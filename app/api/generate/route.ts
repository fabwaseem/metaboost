import { CREDITS_PER_FILE_WITH_USER_VISION_API } from "@/config/api";
import { NextRequest, NextResponse } from "next/server";
import { generators } from "@/config/app";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import axios from "axios";
import {
  CREDITS_PER_FILE_WITH_OUR_API,
  CREDITS_PER_FILE_WITH_USER_API,
  CREDITS_PER_FILE_WITH_VISION_API,
} from "@/config/api";
import { checkApiKeyValidity } from "@/lib/utils";
import { AiApi, User } from "@prisma/client";

export async function POST(req: NextRequest) {
  const { files, generatorId, numKeywords, titleChars } = await req.json();
  const session = await auth();

  if (!session) {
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
    ? user.useAiVision
      ? CREDITS_PER_FILE_WITH_VISION_API
      : CREDITS_PER_FILE_WITH_OUR_API
    : user.useAiVision
      ? CREDITS_PER_FILE_WITH_USER_VISION_API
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
      useVision: user.useAiVision,
      ourKey: ourApi,
    },
  });

  // transfer credits from balance to escrow
  await prisma.credits.update({
    where: { userId: user.id },
    data: {
      balance: { decrement: totalRequiredCredits },
    },
  });

  await prisma.escrow.create({
    data: {
      userId: user.id,
      taskId: task.id,
      amount: totalRequiredCredits,
    },
  });

  // Send a request to the processing server
  try {
    await axios.post(`${process.env.PROCESSING_SERVER_URL}/process`, {
      taskId: task.id,
      files,
      generatorId,
      numKeywords,
      titleChars,
      userId: user.id,
      apiKey,
      apiType,
      ourApi,
      useVision: user.useAiVision,
    });

    return NextResponse.json(
      { success: true, taskId: task.id },
      { status: 200 },
    );
  } catch (error) {
    console.error("Error sending task to processing server:", error);
    await prisma.task.update({
      where: { id: task.id },
      data: { status: "FAILED" },
    });
    return NextResponse.json(
      { success: false, msg: "Failed to start processing task" },
      { status: 500 },
    );
  }
}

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
