"use client";
import TasksTable from "@/components/admin/TasksTable";
import React from "react";
import { motion } from "framer-motion";
import { ClipboardList } from "lucide-react";

const page = () => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4355ff]/20">
            <ClipboardList className="h-6 w-6 text-[#4355ff]" />
          </div>
          <div>
            <h1 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-4xl font-bold tracking-tight text-transparent">
              Recent Tasks
            </h1>
            <p className="mt-2 text-white/60">
              View and manage all your recent generation tasks
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <TasksTable isAdmin={false} />
      </motion.div>
    </>
  );
};

export default page;
