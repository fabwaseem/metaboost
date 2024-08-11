import { NextRequest, NextResponse } from "next/server";
import { generators } from "@/config/app";
import prisma from "@/lib/prisma";
import { ExtendedFile, Generator } from "@/types";
import { PROCESS_FILES_AT_A_TIME, UPDATE_INTERVAL } from "@/config/api";

export async function POST(req: NextRequest, res: NextResponse) {

  const { files, generatorId }: { files: ExtendedFile[]; generatorId: number } =
    await req.json();

  if (!files || !Array.isArray(files) || files.length === 0) {
    return new Response(
      JSON.stringify({ success: false, error: "Invalid files data" }),
      {
        status: 400,
      },
    );
  }

  const generator = generators.find((g) => g.id === generatorId);
  if (!generator) {
    return new Response(
      JSON.stringify({ success: false, error: "Invalid generator" }),
      {
        status: 400,
      },
    );
  }

  // Create a new task in the database
  const task = await prisma.task.create({
    data: {
      status: "PROCESSING",
      totalFiles: files.length,
    },
  });

  // Start processing files asynchronously
  processFilesAsync(task.id, files, generator);

  return NextResponse.json({ success: true, taskId: task.id }, { status: 200 });
}

async function processFilesAsync(
  taskId: string,
  files: ExtendedFile[],
  generator: Generator,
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
    const newResult = await processFile(file, generator);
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

async function processFile(file: ExtendedFile, generator: Generator) {
  // Simulate processing time
  await new Promise((resolve) => setTimeout(resolve, Math.random() * 5000));
  const success = Math.random() > 0.2; // 80% success rate for demonstration

  const title = `Generated ${file.name}`;
  const keywords = ["keyword1", "keyword2"];

  return {
    id: file.id,
    metadata: {
      title,
      keywords,
      status: success,
    },
  };
}
