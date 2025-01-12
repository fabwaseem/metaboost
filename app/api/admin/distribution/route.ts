import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    // Get generator distribution
    const generators = await prisma.task.groupBy({
      by: ["generator"],
      _count: {
        id: true,
      },
    });

    const totalTasks = generators.reduce(
      (acc, curr) => acc + curr._count.id,
      0,
    );
    const generatorDistribution = generators.map((gen) => ({
      name: gen.generator,
      count: gen._count.id,
      percentage: Math.round((gen._count.id / totalTasks) * 100),
    }));

    return NextResponse.json({
      success: true,
      generatorDistribution,
    });
  } catch (error) {
    console.error("Error fetching generator distribution:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch generator distribution" },
      { status: 500 },
    );
  }
}
