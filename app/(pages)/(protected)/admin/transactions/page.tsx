"use client";
import React from "react";
import TransactionsTable from "@/components/admin/TransactionsTable";
import { motion } from "framer-motion";

export default function TransactionsPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent"
        >
          Transactions
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-400"
        >
          Manage and monitor all transactions in your system
        </motion.p>
      </div>
      <TransactionsTable />
    </div>
  );
}
