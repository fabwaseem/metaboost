"use client";
import React from "react";
import { motion } from "framer-motion";
import StatsOverview from "./StatsOverview";
import RecentActivity, { Activity } from "./RecentActivity";
import GeneratorDistribution from "./GeneratorDistribution";

interface AdminDashboardClientProps {
  data: {
    stats: {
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
    recentActivity: Activity[];
    generatorDistribution: any[];
  };
}

export default function AdminDashboardClient({
  data,
}: AdminDashboardClientProps) {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-1"
        >
          <h1 className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-3xl font-bold text-transparent">
            Dashboard
          </h1>
          <p className="text-gray-400">
            Welcome back! Here&apos;s what&apos;s happening with your platform.
          </p>
        </motion.div>
      </div>

      {/* Stats Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <StatsOverview data={data.stats} />
      </motion.div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="overflow-hidden rounded-xl border border-white/10 bg-gray-800/50 backdrop-blur-sm"
        >
          <div className="p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">
              Recent Activity
            </h2>
            <RecentActivity data={data.recentActivity} />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="overflow-hidden rounded-xl border border-white/10 bg-gray-800/50 backdrop-blur-sm"
        >
          <div className="p-6">
            <h2 className="mb-4 text-lg font-semibold text-white">
              Generator Distribution
            </h2>
            <GeneratorDistribution data={data.generatorDistribution} />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
