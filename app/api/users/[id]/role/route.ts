import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { Role } from "@prisma/client";

export async function PATCH(
  request: Request,
  { params }: { params: { id: string } },
) {
  const userId = params.id;
  const data = await request.json();

  if (!data.role || !Object.values(Role).includes(data.role)) {
    return NextResponse.json(
      { error: "Invalid role provided" },
      { status: 400 },
    );
  }

  try {
    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        role: data.role as Role,
      },
    });

    return NextResponse.json(updatedUser);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update user role" },
      { status: 500 },
    );
  }
}
