"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Users,
  CreditCard,
  FileText,
  Settings,
  MessageCircle,
  ChevronLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

const menuItems = [
  { icon: Home, label: "Dashboard", href: "/admin" },
  { icon: Users, label: "Users", href: "/admin/users" },
  { icon: CreditCard, label: "Transactions", href: "/admin/transactions" },
  { icon: FileText, label: "Tasks", href: "/admin/tasks" },
  { icon: MessageCircle, label: "Feedbacks", href: "/admin/feedbacks" },
  { icon: Settings, label: "Settings", href: "/admin/settings" },
];

interface SidebarProps {
  onClose?: () => void;
}

export default function Sidebar({ onClose }: SidebarProps) {
  const pathname = usePathname();

  return (
    <div className="flex h-full flex-col border-r border-white/10 bg-gray-800/50 backdrop-blur-sm">
      {/* Header */}
      <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
        <motion.h1
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gradient-to-r from-[#4355ff] to-[#ff3d79] bg-clip-text text-xl font-bold text-transparent"
        >
          Admin Panel
        </motion.h1>
        {onClose && (
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-gray-400 transition-colors hover:bg-gray-700/50 hover:text-white lg:hidden"
          >
            <ChevronLeft size={20} />
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-4">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.href}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Link
              href={item.href}
              onClick={onClose}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                "group relative overflow-hidden hover:bg-gray-700/50 hover:text-white",
                pathname === item.href
                  ? "bg-gray-700/50 text-white"
                  : "text-gray-400",
              )}
            >
              {pathname === item.href && (
                <motion.div
                  layoutId="active-nav"
                  className="absolute inset-0 bg-gradient-to-r from-[#4355ff]/10 to-[#ff3d79]/10"
                  initial={false}
                  transition={{
                    type: "spring",
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}
              <item.icon className="h-5 w-5 transition-transform group-hover:scale-110" />
              <span className="relative">{item.label}</span>
            </Link>
          </motion.div>
        ))}
      </nav>

      {/* Footer */}
      <div className="border-t border-white/10 p-4">
        <div className="rounded-lg bg-gray-700/30 p-4 backdrop-blur-sm">
          <p className="text-center text-xs text-gray-400">
            MetaBoost Admin v1.0
          </p>
        </div>
      </div>
    </div>
  );
}
