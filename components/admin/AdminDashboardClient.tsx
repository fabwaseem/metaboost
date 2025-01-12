"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import StatsOverview from "./StatsOverview";
import RecentActivity, { Activity } from "./RecentActivity";
import GeneratorDistribution from "./GeneratorDistribution";

interface AdminDashboardData {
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
}

export default function AdminDashboardClient() {
  const [data, setData] = useState<AdminDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const [statsRes, activityRes, distributionRes] = await Promise.all([
          fetch("/api/admin/stats"),
          fetch("/api/admin/activity"),
          fetch("/api/admin/distribution"),
        ]);

        const [statsData, activityData, distributionData] = await Promise.all([
          statsRes.json(),
          activityRes.json(),
          distributionRes.json(),
        ]);

        if (
          !statsData.success ||
          !activityData.success ||
          !distributionData.success
        ) {
          throw new Error("Failed to fetch data");
        }

        setData({
          stats: statsData.stats,
          recentActivity: activityData.recentActivity,
          generatorDistribution: distributionData.generatorDistribution,
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-white/10 border-t-[#4355ff]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <h3 className="text-lg font-medium text-red-400">
            Error loading dashboard
          </h3>
          <p className="mt-2 text-sm text-gray-400">{error}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="space-y-8">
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
