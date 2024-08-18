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

async function getUserApiConfig(
  user: User,
): Promise<{ apiKey: string; apiType: AiApi; ourApi: boolean }> {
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
  const user = await prisma.user.findUnique({
    where: { id: session?.user.id },
  });

  if (!session || !user) {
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

  const { apiKey, apiType, ourApi } = await getUserApiConfig(user);
  const creditsPerFile = ourApi
    ? CREDITS_PER_FILE_WITH_OUR_API
    : CREDITS_PER_FILE_WITH_USER_API;
  const totalRequiredCredits = files.length * creditsPerFile;

  const userCredits = await prisma.credits.findUnique({
    where: { userId: user.id },
  });
  if (!userCredits || userCredits.balance < totalRequiredCredits) {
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

  const updateProgress = async (force = false) => {
    try {
      const currentTime = Date.now();
      if (force || currentTime - lastUpdateTime >= UPDATE_INTERVAL) {
        await prisma.task.update({
          where: { id: taskId },
          data: {
            progress: results.length,
            result: results,
            ...(results.length === files.length && { status: "COMPLETED" }),
          },
        });
        lastUpdateTime = currentTime;
      }
    } catch (error) {
      console.error("Error updating progress:", error);
      // Optionally, you can update the task status to 'FAILED' here as well
      // await prisma.task.update({
      //   where: { id: taskId },
      //   data: { status: "FAILED" },
      // });
    }
  };

  const processSingleFile = async (file: ExtendedFile) => {
    const newResult = await processFile(
      file,
      generator,
      numKeywords,
      apiKey,
      apiType,
      user,
      ourApi,
    );
    results.push(newResult);
    await updateProgress();
    return newResult;
  };

  try {
    for (let i = 0; i < files.length; i += PROCESS_FILES_AT_A_TIME) {
      const batch = files.slice(i, i + PROCESS_FILES_AT_A_TIME);
      await Promise.all(batch.map(processSingleFile));
    }
    await updateProgress(true);
  } catch (error) {
    console.error("Error processing files:", error);
    await prisma.task.update({
      where: { id: taskId },
      data: { status: "FAILED" },
    });
  }
}

async function processFile(
  file: ExtendedFile,
  generator: Generator,
  numKeywords: number,
  apiKey: string,
  apiType: AiApi,
  user: User,
  ourApi: boolean,
) {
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
    await updateUserCredits(
      user.id,
      ourApi ? CREDITS_PER_FILE_WITH_OUR_API : CREDITS_PER_FILE_WITH_USER_API,
      "USAGE",
    );

    const processedMetadata = processMetadata(result.data, file, generator);
    return { id: file.id, metadata: { ...processedMetadata, status: true } };
  } catch (error) {
    console.log("Error processing file:", error);
    return { id: file.id, metadata: { status: false } };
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
    [generator.csvRequirements.structure[0]]: fileName, // Filename or File name
  };

  // Add generated fields
  generator.csvRequirements.generate.forEach((field) => {
    if (metadata[field]) {
      baseMetadata[field] = metadata[field];
    }
  });

  // Special cases
  switch (generator.id) {
    case 1: // AdobeStock
      baseMetadata.Category = metadata.Category ?? 8;
      break;
    case 3: // Freepik
      baseMetadata.Prompt = metadata.Title;
      baseMetadata.Model = "Midjourney 5"; // You might want to make this configurable
      break;
    case 6: // Dreamstime
      baseMetadata.Category1 = 0;
      baseMetadata.Category2 = 0;
      baseMetadata.Category3 = 0;
      break;
  }

  return baseMetadata;
}
