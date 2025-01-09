import React from "react";
import prisma from "@/lib/prisma";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

async function getData() {
  // Get total users
  const userCount = await prisma.user.count();

  // Get total tasks
  const taskCount = await prisma.task.count();

  // Get total revenue
  const totalRevenue = await prisma.transaction.aggregate({
    _sum: {
      amount: true,
    },
    where: {
      status: "COMPLETED",
    },
  });

  // Get recent activity
  const [recentTasks, recentUsers, recentPayments] = await Promise.all([
    prisma.task.findMany({
      take: 5,
      orderBy: [{ createdAt: "desc" }],
      include: { user: true },
    }),
    prisma.user.findMany({
      take: 5,
      orderBy: [{ id: "desc" }],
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
  const recentActivity = [
    ...recentTasks.map((task) => ({
      id: task.id,
      type: "task" as const,
      title: `New Task Created`,
      description: `${task.user.name || "Anonymous"} created a ${task.generator} task`,
      timestamp: task.createdAt.toLocaleString(),
    })),
    ...recentUsers.map((user) => ({
      id: user.id,
      type: "user" as const,
      title: "New User Joined",
      description: `${user.name || "Anonymous"} joined the platform`,
      timestamp: new Date().toLocaleString(), // Use current time since we don't have createdAt
    })),
    ...recentPayments.map((payment) => ({
      id: payment.id,
      type: "payment" as const,
      title: "New Payment",
      description: `${payment.user.name || "Anonymous"} made a ${payment.currency} ${payment.amount} payment`,
      timestamp: payment.createdAt.toLocaleString(),
    })),
  ]
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    )
    .slice(0, 5);

  return {
    stats: {
      users: userCount,
      tasks: taskCount,
      revenue: totalRevenue._sum.amount || 0,
    },
    recentActivity,
    generatorDistribution,
  };
}

export default async function AdminPage() {
  const data = await getData();
  return <AdminDashboardClient data={data} />;
}
