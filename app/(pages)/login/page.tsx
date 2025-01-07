"use client";

import { motion } from "framer-motion";
import GoogleLoginButton from "@/components/common/GoogleLoginButton";
import Link from "next/link";

const LoginPage = () => {
  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#030014] px-6">
      {/* Background Elements */}
      <div className="pointer-events-none absolute inset-0">
        {/* Animated gradient circles */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.2, 0.3],
              y: [0, -50, 0],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-1/4 top-1/4 h-96 w-96 rounded-full bg-[#4355ff] opacity-30 blur-[120px]"
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.3, 0.2],
              x: [-30, 30, -30],
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-48 -left-48 h-96 w-96 rounded-full bg-[#ff3d79] opacity-20 blur-[120px]"
          />
        </div>

        {/* Radial gradient overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(3,0,20,0)_0%,rgba(3,0,20,0.8)_50%,rgba(3,0,20,0.95)_100%)]" />

        {/* Diagonal lines pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,#ffffff10_1px,transparent_1px)] bg-[length:32px_32px]" />
          <div className="absolute inset-0 bg-[linear-gradient(-45deg,#ffffff10_1px,transparent_1px)] bg-[length:32px_32px]" />
        </div>
      </div>

      {/* Content */}
      <div className="relative w-full max-w-md">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl"
        >
          {/* Logo and Title */}
          <Link
            href="/"
            className="mx-auto mb-10 flex items-center justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="relative"
            >
              <span className="relative bg-gradient-to-r from-[#4355ff] via-white to-[#ff3d79] bg-clip-text text-4xl font-bold tracking-tight text-transparent">
                MetaBoost
              </span>
              <motion.div
                className="absolute -bottom-2 left-0 h-[2px] w-full origin-left bg-gradient-to-r from-[#4355ff] to-[#ff3d79]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              />
            </motion.div>
          </Link>

          {/* Welcome Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-center"
          >
            <div className="relative mb-4 overflow-hidden">
              <motion.h1
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 0.5,
                  delay: 0.2,
                  ease: [0.33, 1, 0.68, 1],
                }}
                className="bg-gradient-to-r from-white via-white to-zinc-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl"
              >
                Welcome Back
              </motion.h1>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <p className="text-base leading-7 text-zinc-400">
                Sign in to continue your journey with{" "}
                <span className="text-white">MetaBoost</span> and{" "}
                <span className="bg-gradient-to-r from-[#4355ff] to-[#ff3d79] bg-clip-text font-medium text-transparent">
                  supercharge your content workflow
                </span>
                .
              </p>
            </motion.div>
          </motion.div>

          {/* Login Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-10"
          >
            <GoogleLoginButton />
          </motion.div>

          {/* Additional Info */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 text-center text-sm text-zinc-400"
          >
            By signing in, you agree to our{" "}
            <Link
              href="/terms"
              className="relative inline-block text-white transition-colors hover:text-[#4355ff]"
            >
              <span className="relative">
                Terms of Service
                <span className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#4355ff] transition-transform duration-300 group-hover:scale-x-100" />
              </span>
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy"
              className="relative inline-block text-white transition-colors hover:text-[#4355ff]"
            >
              <span className="relative">
                Privacy Policy
                <span className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-[#4355ff] transition-transform duration-300 group-hover:scale-x-100" />
              </span>
            </Link>
          </motion.p>

          {/* Hover gradient effect */}
          <motion.div
            initial={false}
            animate={{ opacity: [0, 0.15, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute inset-0 -z-10 bg-gradient-to-br from-[#4355ff]/20 via-transparent to-[#ff3d79]/20 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          />
        </motion.div>

        {/* Back to Home */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-8 text-center"
        >
          <Link
            href="/"
            className="group inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-white"
          >
            <span className="relative">
              ←
              <span className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100" />
            </span>
            <span className="relative">
              Back to home
              <span className="absolute bottom-0 left-0 h-[1px] w-full origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100" />
            </span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default LoginPage;
