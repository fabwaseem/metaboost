"use client";
import Sidebar from "@/components/app/Sidebar";
import Feedback from "@/components/Feedback";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import React from "react";
import { motion } from "framer-motion";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen bg-[#030014]">
      <Sidebar />
      <div className="relative flex h-screen flex-1 flex-col overflow-hidden bg-[#030014]">
        {/* Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(3,0,20,0)_0%,rgba(3,0,20,0.7)_50%,rgba(3,0,20,0.9)_100%)]" />
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[linear-gradient(45deg,#ffffff10_1px,transparent_1px)] bg-[length:32px_32px]" />
            <div className="absolute inset-0 bg-[linear-gradient(-45deg,#ffffff10_1px,transparent_1px)] bg-[length:32px_32px]" />
          </div>
        </div>

        {/* Content */}
        <ScrollArea className="relative flex-1">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="p-5 lg:p-10"
          >
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5  backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
              <div className="relative p-4 lg:p-6">{children}</div>
            </div>
          </motion.div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>

      <Feedback />
    </div>
  );
};

export default layout;
