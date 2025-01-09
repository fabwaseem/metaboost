"use client";
import React from "react";
import { motion } from "framer-motion";
import { Home, ArrowLeft } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";

export default function NotFound() {
  const pathname = usePathname();
  const router = useRouter();
  const isFromDashboard = pathname?.includes("/dashboard");

  const handleNavigation = () => {
    if (isFromDashboard) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-900 px-4">
      <div className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="h-64 w-64 animate-pulse rounded-full bg-[#4355ff]/20 blur-3xl" />
          </div>
          <h1 className="relative bg-gradient-to-r from-white to-gray-400 bg-clip-text text-8xl font-bold text-transparent sm:text-9xl">
            404
          </h1>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mt-8 text-2xl font-semibold text-white"
        >
          Page not found
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-4 text-gray-400"
        >
          Sorry, we couldn&apos;t find the page you&apos;re looking for.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-8"
        >
          <button
            onClick={handleNavigation}
            className="inline-flex items-center gap-2 rounded-lg bg-[#4355ff] px-6 py-3 text-sm font-medium text-white transition-all hover:bg-[#4355ff]/90"
          >
            {isFromDashboard ? (
              <>
                <ArrowLeft className="h-4 w-4" />
                Back to Dashboard
              </>
            ) : (
              <>
                <Home className="h-4 w-4" />
                Back to Home
              </>
            )}
          </button>
        </motion.div>
      </div>

      {/* Background decoration */}
      <div className="pointer-events-none fixed inset-0 flex items-center justify-center">
        <div className="h-[500px] w-[500px] animate-pulse rounded-full bg-[#4355ff]/5 blur-3xl" />
      </div>
      <div className="pointer-events-none fixed inset-0 flex items-center justify-center">
        <div className="h-[300px] w-[300px] animate-pulse rounded-full bg-[#ff3d79]/5 blur-3xl" />
      </div>
    </div>
  );
}
