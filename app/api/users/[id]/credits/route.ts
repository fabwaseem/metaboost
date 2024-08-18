import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } },
) {
  const userId = params.id;
  const { balance } = await request.json();

  try {
    const updatedCredits = await prisma.credits.upsert({
      where: { userId: userId },
      update: { balance: balance },
      create: { userId: userId, balance: balance },
    });

    return NextResponse.json(updatedCredits);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update credits" },
      { status: 500 },
    );
  }
}
