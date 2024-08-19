import { NextRequest, NextResponse } from "next/server";
import { generators } from "@/config/app";
import prisma from "@/lib/prisma";
import { ExtendedFile, Generator } from "@/types";
import {
  CREDITS_PER_FILE_WITH_OUR_API,
  CREDITS_PER_FILE_WITH_USER_API,
  PROCESS_FILES_AT_A_TIME,
  UPDATE_INTERVAL,
} from "@/config/api";
import { checkApiKeyValidity, getMetadadataByFilename } from "@/lib/utils";
import { generatePrompt } from "@/lib/prompt";
import { updateUserCredits } from "@/lib/user";
import { auth } from "@/auth";
import { AiApi, User } from "@prisma/client";
import pLimit from "p-limit";

export const config = {
  runtime: "edge",
  regions: ["iad1"], // Specify the region(s) you want to deploy to
};

async function getUserApiConfig(user: User): Promise<{
  apiKey: string;
  apiType: AiApi;
  ourApi: boolean;
}> {
  if (user.openAiApiKey && user.geminiApiKey) {
    return {
      apiKey:
        user.preferredApi === "GEMINI" ? user.geminiApiKey : user.openAiApiKey,
      apiType: user.preferredApi as AiApi,
      ourApi: false,
    };
  } else if (user.openAiApiKey) {
    return { apiKey: user.openAiApiKey, apiType: "OPENAI", ourApi: false };
  } else if (user.geminiApiKey) {
    return { apiKey: user.geminiApiKey, apiType: "GEMINI", ourApi: false };
  }
  return {
    apiKey: process.env.OPENAI_API_KEY!,
    apiType: "OPENAI",
    ourApi: true,
  };
}

export async function POST(req: NextRequest) {
  const { files, generatorId, numKeywords } = await req.json();
  const session = await auth();

  if (!session?.user.id) {
    return NextResponse.json(
      { success: false, msg: "Unauthorized" },
      { status: 401 },
    );
  }

  if (!files?.length) {
    return NextResponse.json(
      { success: false, msg: "No files provided" },
      { status: 400 },
    );
  }

  const generator = generators.find((g) => g.id === generatorId);
  if (!generator) {
    return NextResponse.json(
      { success: false, msg: "Invalid generator ID" },
      { status: 400 },
    );
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { credits: true },
  });

  if (!user) {
    return NextResponse.json(
      { success: false, msg: "User not found" },
      { status: 404 },
    );
  }

  const { apiKey, apiType, ourApi } = await getUserApiConfig(user);
  const creditsPerFile = ourApi
    ? CREDITS_PER_FILE_WITH_OUR_API
    : CREDITS_PER_FILE_WITH_USER_API;
  const totalRequiredCredits = files.length * creditsPerFile;

  if (!user.credits || user.credits.balance < totalRequiredCredits) {
    return NextResponse.json(
      {
        success: false,
        msg: "Insufficient credits, buy now to keep generating",
      },
      { status: 402 },
    );
  }

  const apiCheck = await checkApiKeyValidity(apiType, apiKey);
  if (!apiCheck.success) {
    return NextResponse.json(
      {
        success: false,
        msg: ourApi
          ? "Something went wrong, please try again later"
          : apiCheck.msg,
      },
      { status: 400 },
    );
  }

  const task = await prisma.task.create({
    data: {
      status: "PROCESSING",
      totalFiles: files.length,
      generator: generator.title,
      creditsUsed: totalRequiredCredits,
      userId: user.id,
    },
  });

  // Start processing files asynchronously
  processFilesAsync(
    task.id,
    files,
    generator,
    numKeywords,
    user,
    apiKey,
    apiType,
    ourApi,
  );

  return NextResponse.json({ success: true, taskId: task.id }, { status: 200 });
}

async function processFilesAsync(
  taskId: string,
  files: ExtendedFile[],
  generator: Generator,
  numKeywords: number,
  user: User,
  apiKey: string,
  apiType: AiApi,
  ourApi: boolean,
) {
  let results: any[] = [];
  let lastUpdateTime = Date.now();
  let processedImages = 0;
  let failedImages = 0;

  const updateProgress = async (force = false) => {
    const currentTime = Date.now();
    if (force || currentTime - lastUpdateTime >= UPDATE_INTERVAL) {
      await prisma.task.update({
        where: { id: taskId },
        data: {
          progress: processedImages,
          // failedCount: failedImages,
          result: results,
          status:
            processedImages + failedImages === files.length
              ? "COMPLETED"
              : "PROCESSING",
        },
      });
      lastUpdateTime = currentTime;
    }
  };

  const processSingleFile = async (file: ExtendedFile, retryCount = 0) => {
    try {
      const prompt = generatePrompt(generator, numKeywords);
      const result = await getMetadadataByFilename({
        filename: file.title,
        [apiType === "OPENAI" ? "openAiApiKey" : "geminiApiKey"]: apiKey,
        metadataPrompt: prompt,
      });

      if (!result.success) {
        throw new Error(result.msg);
      }

      processedImages++;
      const processedMetadata = processMetadata(result.data, file, generator);
      results.push({
        id: file.id,
        metadata: { ...processedMetadata, status: true },
      });
    } catch (error) {
      console.error("Error processing file:", file.title, error);

      if (retryCount < 2) {
        // Retry up to 2 times
        console.log(`Retrying file: ${file.title}, attempt ${retryCount + 1}`);
        await processSingleFile(file, retryCount + 1);
      } else {
        failedImages++;
        results.push({
          id: file.id,
          metadata: { status: false },
        });
      }
    }

    await updateProgress();
  };

  try {
    const limit = pLimit(PROCESS_FILES_AT_A_TIME);
    await Promise.all(
      files.map((file) => limit(() => processSingleFile(file))),
    );

    // Update credits only once after all files are processed
    const creditsUsed =
      processedImages *
      (ourApi ? CREDITS_PER_FILE_WITH_OUR_API : CREDITS_PER_FILE_WITH_USER_API);
    await updateUserCredits(user.id, creditsUsed, "USAGE");

    await updateProgress(true);
  } catch (error) {
    console.log("Error processing files:", error);
    if (failedImages === files.length) {
      await prisma.task.update({
        where: { id: taskId },
        data: { status: "FAILED" },
      });
    }
  }
}

function processMetadata(
  metadata: any,
  file: ExtendedFile,
  generator: Generator,
) {
  let fileName = file.filename;
  if (generator.id === 4) {
    fileName = fileName.replace(/\s+/g, "_");
  }

  const baseMetadata: { [key: string]: any } = {
    [generator.csvRequirements.structure[0]]: fileName,
  };

  generator.csvRequirements.generate.forEach((field) => {
    if (metadata[field]) {
      baseMetadata[field] = metadata[field];
    }
  });

  switch (generator.id) {
    case 1:
      baseMetadata.Category = metadata.Category ?? 8;
      break;
    case 3:
      baseMetadata.Prompt = metadata.Title;
      baseMetadata.Model = "Midjourney 5";
      break;
    case 6:
      baseMetadata.Category1 = 0;
      baseMetadata.Category2 = 0;
      baseMetadata.Category3 = 0;
      break;
  }

  return baseMetadata;
}
