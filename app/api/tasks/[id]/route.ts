import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } },
) {
  const taskId = params.id;

  if (!taskId) {
    return NextResponse.json({ error: "Task ID is required" }, { status: 400 });
  }

  const session = await auth();

  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found" }, { status: 403 });
  }

  let allowDelete = false;

  if (user.role !== "USER") {
    allowDelete = true;
  } else {
    const task = await prisma.task.findUnique({
      where: { id: taskId },
    });

    if (task && task.userId === user.id) {
      allowDelete = true;
    }
  }

  if (!allowDelete) {
    return NextResponse.json(
      { error: "You are not authorized to delete this task" },
      { status: 403 },
    );
  }

  try {
    await prisma.task.delete({
      where: { id: taskId },
    });

    return NextResponse.json({ message: "Task deleted successfully" });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete task" },
      { status: 500 },
    );
  }
}
