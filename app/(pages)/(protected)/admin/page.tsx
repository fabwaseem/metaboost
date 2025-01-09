import React from "react";
import prisma from "@/lib/prisma";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";
import { getPKRtoUSDRate } from "@/lib/exchange";

export const dynamic = "force-dynamic";

async function getData() {
  // Use UTC time to avoid timezone issues
  const now = new Date();
  const thirtyDaysAgo = new Date(now);
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  // Get current total users and tasks
  const [currentUserCount, currentTaskCount] = await Promise.all([
    prisma.user.count(),
    prisma.task.count(),
  ]);

  // Get user and task counts from 30 days ago
  const [previousUserCount, previousTaskCount] = await Promise.all([
    prisma.user.count({
      where: {
        createdAt: {
          lt: thirtyDaysAgo,
        },
      },
    }),
    prisma.task.count({
      where: {
        createdAt: {
          lt: thirtyDaysAgo,
        },
      },
    }),
  ]);

  // Calculate changes
  const userChange =
    previousUserCount === 0
      ? currentUserCount === 0
        ? 0
        : 100
      : Math.round(
          ((currentUserCount - previousUserCount) / previousUserCount) * 100,
        );

  const taskChange =
    previousTaskCount === 0
      ? currentTaskCount === 0
        ? 0
        : 100
      : Math.round(
          ((currentTaskCount - previousTaskCount) / previousTaskCount) * 100,
        );

  // Get transactions and handle currency conversion
  const [currentTransactions, previousTransactions] = await Promise.all([
    prisma.transaction.findMany({
      where: {
        status: "COMPLETED",
      },
      select: {
        amount: true,
        currency: true,
      },
    }),
    prisma.transaction.findMany({
      where: {
        status: "COMPLETED",
        createdAt: {
          lt: thirtyDaysAgo,
        },
      },
      select: {
        amount: true,
        currency: true,
      },
    }),
  ]);

  let currentRevenue = 0;
  let previousRevenue = 0;

  try {
    // Get PKR to USD rate (cached if available)
    const pkrToUsdRate = await getPKRtoUSDRate();

    // Calculate current revenue in USD
    currentRevenue = currentTransactions.reduce((acc, transaction) => {
      if (transaction.currency === "PKR") {
        return acc + transaction.amount * pkrToUsdRate;
      }
      return acc + transaction.amount;
    }, 0);

    // Calculate previous revenue in USD
    previousRevenue = previousTransactions.reduce((acc, transaction) => {
      if (transaction.currency === "PKR") {
        return acc + transaction.amount * pkrToUsdRate;
      }
      return acc + transaction.amount;
    }, 0);
  } catch (error) {
    console.error("Error calculating revenue:", error);
    // Fallback: Just sum up all transactions without conversion
    currentRevenue = currentTransactions.reduce(
      (acc, transaction) => acc + transaction.amount,
      0,
    );
    previousRevenue = previousTransactions.reduce(
      (acc, transaction) => acc + transaction.amount,
      0,
    );
  }

  const revenueChange =
    previousRevenue === 0
      ? currentRevenue === 0
        ? 0
        : 100
      : Math.round(
          ((currentRevenue - previousRevenue) / previousRevenue) * 100,
        );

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

  // Get generator distribution
  const generators = await prisma.task.groupBy({
    by: ["generator"],
    _count: {
      id: true,
    },
  });

  const totalTasks = generators.reduce((acc, curr) => acc + curr._count.id, 0);
  const generatorDistribution = generators.map((gen) => ({
    name: gen.generator,
    count: gen._count.id,
    percentage: Math.round((gen._count.id / totalTasks) * 100),
  }));

  // Format recent activity
  console.log(recentUsers);
  const recentActivity = [
    ...recentTasks.map((task) => ({
      id: task.id,
      type: "task" as const,
      title: `New Task Created`,
      description: `${task.user.name || "Anonymous"} created a ${task.generator} task`,
      timestamp: task.createdAt
    })),
    ...recentUsers.map((user) => ({
      id: user.id,
      type: "user" as const,
      title: "New User Joined",
      description: `${user.name || "Anonymous"} joined the platform`,
      timestamp: user.createdAt
    })),
    ...recentPayments.map((payment) => ({
      id: payment.id,
      type: "payment" as const,
      title: "New Payment",
      description: `${payment.user.name || "Anonymous"} made a ${payment.currency} ${payment.amount} payment`,
      timestamp: payment.createdAt
    })),
  ]
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 5);

  return {
    stats: {
      users: {
        total: currentUserCount,
        change: userChange,
      },
      tasks: {
        total: currentTaskCount,
        change: taskChange,
      },
      revenue: {
        total: Math.round(currentRevenue * 100) / 100,
        change: revenueChange,
      },
    },
    recentActivity,
    generatorDistribution,
  };
}

export default async function AdminPage() {
  const data = await getData();
  return <AdminDashboardClient data={data} />;
}
