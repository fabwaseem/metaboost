import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");

  const skip = (page - 1) * limit;

  try {
    const tasks = await prisma.task.findMany({
      skip,
      take: limit,
      include: { user: true },
      orderBy: { createdAt: "desc" },
    });

    const total = await prisma.task.count();
    const pageCount = Math.ceil(total / limit);

    return NextResponse.json(
      {
        success: true,
        tasks,
        pageCount,
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, msg: "Failed to fetch tasks" },
      { status: 500 },
    );
  }
}
