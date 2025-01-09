"use client";
import React from "react";
import { motion } from "framer-motion";
import { FileText, User, DollarSign } from "lucide-react";
import moment from "moment";

export interface Activity {
  id: string;
  type: "task" | "user" | "payment";
  title: string;
  description: string;
  timestamp: Date;
}

interface RecentActivityProps {
  data: Activity[];
}

const getActivityIcon = (type: Activity["type"]) => {
  switch (type) {
    case "task":
      return FileText;
    case "user":
      return User;
    case "payment":
      return DollarSign;
  }
};

export default function RecentActivity({ data }: RecentActivityProps) {
  return (
    <div className="space-y-4">
      {data.length === 0 ? (
        <p className="text-center text-gray-400">No recent activity</p>
      ) : (
        data.map((activity, index) => {
          const Icon = getActivityIcon(activity.type);
          return (
            <motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-start space-x-4 rounded-lg border border-white/10 bg-gray-900/50 p-4"
            >
              <div className="rounded-full bg-gray-800 p-2">
                <Icon className="h-4 w-4 text-gray-400" />
              </div>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium text-white">
                  {activity.title}
                </p>
                <p className="text-xs text-gray-400">{activity.description}</p>
              </div>
              <p className="text-xs text-gray-500">
                {moment(activity.timestamp).fromNow()}
              </p>
            </motion.div>
          );
        })
      )}
    </div>
  );
}
