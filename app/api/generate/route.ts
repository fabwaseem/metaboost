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
export async function POST(req: NextRequest, res: NextResponse) {
  const {
    files,
    generatorId,
    numKeywords,
  }: { files: ExtendedFile[]; generatorId: number; numKeywords: number } =
    await req.json();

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

  if (!files || !Array.isArray(files) || files.length === 0) {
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

  const userCredits = await prisma.credits.findUnique({
    where: { userId: user.id },
  });

  let apiKey: string | undefined;
  let apiType: AiApi | undefined;

  let ourApi = false;

  if (user.openAiApiKey && user.geminiApiKey) {
    // User has both keys, use preferred API
    if (user.preferredApi === "GEMINI") {
      apiKey = user.geminiApiKey;
      apiType = "GEMINI";
    } else {
      apiKey = user.openAiApiKey;
      apiType = "OPENAI";
    }
  } else if (user.openAiApiKey) {
    apiKey = user.openAiApiKey;
    apiType = "OPENAI";
  } else if (user.geminiApiKey) {
    apiKey = user.geminiApiKey;
    apiType = "GEMINI";
  } else {
    // User hasn't added any keys, use our OpenAI key
    apiKey = process.env.OPENAI_API_KEY;
    apiType = "OPENAI";
    ourApi = true;
  }

  const totalRequiredCredits =
    files.length *
    (ourApi ? CREDITS_PER_FILE_WITH_OUR_API : CREDITS_PER_FILE_WITH_USER_API);
  if (!userCredits || userCredits.balance < totalRequiredCredits) {
    return NextResponse.json(
      {
        success: false,
        msg: "Insufficient credits, buy now to keep generating",
      },
      { status: 402 },
    );
  }

  const apiCheck = await checkApiKeyValidity("OPENAI", apiKey + "");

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

  // Create a new task in the database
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
    totalRequiredCredits,
  );

  return NextResponse.json({ success: true, taskId: task.id }, { status: 200 });
}

async function processFilesAsync(
  taskId: string,
  files: ExtendedFile[],
  generator: Generator,
  numKeywords: number,
  user: User,
  totalRequiredCredits: number,
) {
  let results: any[] = [];
  let lastUpdateTime = Date.now();

  const updateProgress = async (force = false) => {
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
  };

  const processSingleFile = async (file: ExtendedFile) => {
    const newResult = await processFile(
      file,
      generator,
      numKeywords,
      user,
      totalRequiredCredits,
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

    // Ensure final update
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
  user: User,
  totalRequiredCredits: number,
) {
  try {
    const prompt = generatePrompt(generator, numKeywords);

    let apiKey: string | undefined;
    let apiType: AiApi | undefined;

    if (user.openAiApiKey && user.geminiApiKey) {
      // User has both keys, use preferred API
      if (user.preferredApi === "GEMINI") {
        apiKey = user.geminiApiKey;
        apiType = "GEMINI";
      } else {
        apiKey = user.openAiApiKey;
        apiType = "OPENAI";
      }
    } else if (user.openAiApiKey) {
      apiKey = user.openAiApiKey;
      apiType = "OPENAI";
    } else if (user.geminiApiKey) {
      apiKey = user.geminiApiKey;
      apiType = "GEMINI";
    } else {
      // User hasn't added any keys, use our OpenAI key
      apiKey = process.env.OPENAI_API_KEY;
      apiType = "OPENAI";
    }

    const result = await getMetadadataByFilename({
      filename: file.name,
      [apiType === "OPENAI" ? "openAiApiKey" : "geminiApiKey"]: apiKey,
      metadataPrompt: prompt,
    });

    if (!result.success) {
      throw new Error(result.msg);
    }
    // Update user credits

    await updateUserCredits(user.id, totalRequiredCredits, "USAGE");
    const processedMetadata = processMetadata(result.data, file, generator);
    return {
      id: file.id,
      metadata: {
        ...processedMetadata,
        status: true,
      },
    };
  } catch (error: any) {
    console.log("Error processing file");
    return {
      id: file.id,
      metadata: {
        status: false,
      },
    };
  }
}

const processMetadata = (
  metadata: any,
  file: ExtendedFile,
  generator: Generator,
) => {
  let processedMetadata: { [key: string]: any } = {};
  const generatorId = generator.id;
  switch (generatorId) {
    case 1:
      processedMetadata = {
        Filename: file.name,
        Title: metadata.Title,
        Keywords: metadata.Keywords,
        Category: metadata.Category ?? 8,
      };
      break;
    case 2:
      processedMetadata = {
        Filename: file.name,
        Description: metadata.Description,
        Keywords: metadata.Keywords,
        Categories: metadata.Categories,
      };
      break;
    case 3:
      processedMetadata = {
        "File name": file.name,
        Title: metadata.Title,
        Keywords: metadata.Keywords,
        Prompt: metadata.Title,
        Model: "Midjourney 5",
      };
      break;
    case 4:
      processedMetadata = {
        Filename: file.name,
        Title: metadata.Title,
        Description: metadata.Description,
        Keywords: metadata.Keywords,
      };
      break;
    case 5:
      processedMetadata = {
        Filename: file.name,
        Title: metadata.Title,
        Description: metadata.Description,
        Keywords: metadata.Keywords,
      };
      break;
    case 6:
      processedMetadata = {
        Filename: file.name,
        "Image Name": metadata["Image Name"],
        Description: metadata.Description,
        Category1: 0,
        Category2: 0,
        Category3: 0,
        Keywords: metadata.Keywords,
      };
      break;
  }

  return processedMetadata;
};
