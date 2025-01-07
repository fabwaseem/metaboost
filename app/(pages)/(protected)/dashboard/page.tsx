"use client";

import CreateForm from "@/components/app/CreateForm";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const DashboardPage = () => {
  return (
    <div className="relative min-h-screen">
      

      {/* Content */}
      <div className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4355ff]/20">
              <Sparkles className="h-6 w-6 text-[#4355ff]" />
            </div>
            <div>
              <h1 className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent">
                Generate CSV
              </h1>
              <p className="mt-2 text-zinc-400">
                Create and customize your CSV files with our powerful generator
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <CreateForm />
        </motion.div>
      </div>
    </div>
  );
};

export default DashboardPage;
