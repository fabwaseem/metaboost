import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const [userCount, taskCount] = await Promise.all([
      prisma.user.count(),
      prisma.task.count(),
    ]);

    // Get total files processed from all tasks
    const totalFiles = await prisma.task.aggregate({
      _sum: {
        totalFiles: true,
      },
    });

    // We support 6 major platforms: Shutterstock, Adobe Stock, Getty Images,
    // iStock, Alamy, and Pond5
    const supportedPlatforms = 6;

    return NextResponse.json({
      success: true,
      stats: {
        activeUsers: userCount,
        filesProcessed: totalFiles._sum.totalFiles || 0,
        supportedPlatforms,
      },
    });
  } catch (error) {
    console.error("Error fetching stats:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch stats" },
      { status: 500 },
    );
  }
}
