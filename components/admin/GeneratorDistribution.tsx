"use client";
import React from "react";
import { motion } from "framer-motion";

interface GeneratorStats {
  name: string;
  count: number;
  percentage: number;
}

interface GeneratorDistributionProps {
  data: GeneratorStats[];
}

export default function GeneratorDistribution({
  data,
}: GeneratorDistributionProps) {
  return (
    <div className="space-y-4">
      {data.length === 0 ? (
        <p className="text-center text-gray-400">No generator data available</p>
      ) : (
        data.map((generator, index) => (
          <motion.div
            key={generator.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="space-y-2"
          >
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium text-white">
                  {generator.name}
                </p>
                <p className="text-xs text-gray-400">
                  {generator.count} tasks generated
                </p>
              </div>
              <span className="text-sm font-medium text-gray-400">
                {generator.percentage}%
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-gray-700">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${generator.percentage}%` }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full bg-gradient-to-r from-[#4355ff] to-[#ff3d79]"
              />
            </div>
          </motion.div>
        ))
      )}
    </div>
  );
}
