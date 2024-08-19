import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { FeedbackStatus } from "@prisma/client";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "10");

  const skip = (page - 1) * limit;

  try {
    const feedbacks = await prisma.feedback.findMany({
      skip,
      take: limit,
      include: { user: true },
      orderBy: { createdAt: "desc" },
    });

    const total = await prisma.feedback.count();
    const pageCount = Math.ceil(total / limit);

    return NextResponse.json({ feedbacks, pageCount });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch feedbacks" },
      { status: 500 },
    );
  }
}
