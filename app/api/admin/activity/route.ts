import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    // Get recent activity
    const [recentTasks, recentUsers, recentPayments] = await Promise.all([
      prisma.task.findMany({
        take: 5,
        orderBy: [{ createdAt: "desc" }],
        include: { user: true },
      }),
      prisma.user.findMany({
        take: 5,
        orderBy: [{ createdAt: "desc" }],
      }),
      prisma.transaction.findMany({
        take: 5,
        orderBy: [{ createdAt: "desc" }],
        include: { user: true },
        where: {
          status: "COMPLETED",
        },
      }),
    ]);

    // Format recent activity
    const recentActivity = [
      ...recentTasks.map((task) => ({
        id: task.id,
        type: "task" as const,
        title: `New Task Created`,
        description: `${task.user.name || "Anonymous"} created a ${task.generator} task`,
        timestamp: task.createdAt,
      })),
      ...recentUsers.map((user) => ({
        id: user.id,
        type: "user" as const,
        title: "New User Joined",
        description: `${user.name || "Anonymous"} joined the platform`,
        timestamp: user.createdAt,
      })),
      ...recentPayments.map((payment) => ({
        id: payment.id,
        type: "payment" as const,
        title: "New Payment",
        description: `${payment.user.name || "Anonymous"} made a ${payment.currency} ${payment.amount} payment`,
        timestamp: payment.createdAt,
      })),
    ]
      .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
      .slice(0, 5);

    return NextResponse.json({
      success: true,
      recentActivity,
    });
  } catch (error) {
    console.error("Error fetching recent activity:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch recent activity" },
      { status: 500 },
    );
  }
}
