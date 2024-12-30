"use client";
import { ADMIN_ROLES } from "@/config/api";
import { fetchUserData } from "@/store/slices/userSlice";
import { useAppDispatch, useAppSelector } from "@/store/useRedux";
import { redirect, usePathname } from "next/navigation";
import React, { useEffect } from "react";
import { motion } from "framer-motion";

const Loader = ({ children }: { children: React.ReactNode }) => {
  const user = useAppSelector((state) => state.user);
  const dispatch = useAppDispatch();
  useEffect(() => {
    dispatch(fetchUserData());
  }, []);
  const pathname = usePathname();

  if (user.status !== "succeeded") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#030014]">
        {/* Background Elements */}
        <div className="pointer-events-none fixed inset-0">
          {/* Animated gradient circles */}
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.15, 0.1],
            }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[20%] top-[20%] h-[800px] w-[800px] rounded-full bg-[#4355ff] opacity-10 blur-[150px]"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col items-center justify-center">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-16"
          >
            <h1 className="bg-gradient-to-r from-[#4355ff] to-[#ff3d79] bg-clip-text text-5xl font-bold text-transparent">
              Meta<span className="text-[#ff3d79]">Boost</span>
            </h1>
          </motion.div>

          {/* Loading Animation */}
          <div className="relative mb-16">
            <motion.div
              className="h-24 w-24 rounded-full border-[3px] border-[#1a1a2e]"
              style={{
                borderTopColor: "#4355ff",
                borderRightColor: "#ff3d79",
              }}
              animate={{ rotate: 360 }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </div>

          {/* Text Content */}
          <div className="text-center">
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-3 text-2xl font-medium text-white/90"
            >
              Setting Up Your Workspace
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-base text-white/60"
            >
              We&aposre preparing everything for you...
            </motion.p>
          </div>

          {/* Progress Bar */}
          <motion.div
            className="relative mt-12 h-[2px] w-[300px] overflow-hidden"
            style={{ background: "rgba(255, 255, 255, 0.1)" }}
          >
            <motion.div
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#4355ff] to-[#ff3d79]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.div>

          {/* Status */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-6 flex items-center gap-2 text-sm text-white/40"
          >
            <span className="inline-block animate-pulse text-[#4355ff]">
              ⚡
            </span>
            <span>Initializing your dashboard</span>
          </motion.div>
        </div>
      </div>
    );
  }

  // check if its /admin* route and user.role not in admin roles
  if (
    pathname.startsWith("/admin") &&
    !ADMIN_ROLES.includes(user.data?.role + "")
  ) {
    redirect("/login");
  }

  return <>{children}</>;
};

export default Loader;
