"use client";
import React from "react";
import { Users, FileText, DollarSign, Cpu } from "lucide-react";
import { motion } from "framer-motion";

interface StatsOverviewProps {
  data: {
    users: {
      total: number;
      change: number;
    };
    tasks: {
      total: number;
      change: number;
    };
    revenue: {
      total: number;
      change: number;
    };
    apiCost: {
      total: number;
      change: number;
    };
  };
}

const stats = [
  {
    name: "Total Users",
    value: (data: StatsOverviewProps["data"]) => data.users.total,
    change: (data: StatsOverviewProps["data"]) => data.users.change,
    icon: Users,
  },
  {
    name: "Total Tasks",
    value: (data: StatsOverviewProps["data"]) => data.tasks.total,
    change: (data: StatsOverviewProps["data"]) => data.tasks.change,
    icon: FileText,
  },
  {
    name: "Total Revenue",
    value: (data: StatsOverviewProps["data"]) =>
      `$${data.revenue.total.toLocaleString()}`,
    change: (data: StatsOverviewProps["data"]) => data.revenue.change,
    icon: DollarSign,
  },
  {
    name: "API Cost",
    value: (data: StatsOverviewProps["data"]) =>
      `$${data.apiCost.total < 0.01 ? data.apiCost.total.toFixed(5) : data.apiCost.total.toLocaleString()}`,
    change: (data: StatsOverviewProps["data"]) => data.apiCost.change,
    icon: Cpu,
  },
];

export default function StatsOverview({ data }: StatsOverviewProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.name}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="relative overflow-hidden rounded-xl border border-white/10 bg-gray-800/50 p-6 backdrop-blur-sm"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
          <div className="relative">
            <div className="flex items-center">
              <div className="rounded-lg bg-gray-900/50 p-2">
                <stat.icon className="h-5 w-5 text-gray-400" />
              </div>
              <div className="ml-auto text-sm font-medium">
                <span
                  className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                    stat.change(data) > 0
                      ? "bg-green-400/10 text-green-400"
                      : stat.change(data) < 0
                        ? "bg-red-400/10 text-red-400"
                        : "bg-gray-400/10 text-gray-400"
                  }`}
                >
                  {stat.change(data) > 0 ? "+" : ""}
                  {stat.change(data)}%
                </span>
              </div>
            </div>
            <h3 className="mt-4 text-2xl font-bold text-white">
              {stat.value(data)}
            </h3>
            <p className="mt-1 text-sm text-gray-400">{stat.name}</p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
