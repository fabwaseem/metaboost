
import { NextRequest, NextResponse } from "next/server";
import { generators } from "@/config/app";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import axios from "axios";
import {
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
  });

  if (!user) {
    return NextResponse.json(
      { success: false, msg: "User not found" },
      { status: 404 },
    );
  }

  const keyData = await getUserApiConfig(user);

  if (!keyData) {
    return NextResponse.json(
      { success: false, msg: "No API key found, please add one in settings" },
      { status: 400 },
    );
  }

  const apiCheck = await checkApiKeyValidity(keyData.apiType, keyData.apiKey);
  if (!apiCheck.success) {
    return NextResponse.json(
      {
        success: false,
        msg: "Something went wrong, please try again later",
      },
      { status: 400 },
    );
  }

  const task = await prisma.task.create({
    data: {
      status: "PROCESSING",
      totalFiles: files.length,
      generator: generator.title,
      creditsUsed: 0,
      userId: user.id,
      useVision: user.useAiVision,
      ourKey: false,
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
      apiKey: keyData.apiKey,
      apiType: keyData.apiType,
      ourApi: false,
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
} | null> {
  if (user.openAiApiKey && user.geminiApiKey) {
    return {
      apiKey:
        user.preferredApi === "GEMINI" ? user.geminiApiKey : user.openAiApiKey,
      apiType: user.preferredApi as AiApi,
    };
  } else if (user.openAiApiKey) {
    return { apiKey: user.openAiApiKey, apiType: "OPENAI" };
  } else if (user.geminiApiKey) {
    return { apiKey: user.geminiApiKey, apiType: "GEMINI" };
  }
  return null;
}
