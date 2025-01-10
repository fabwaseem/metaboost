import React from "react";
import { Shield, Eye, CreditCard, Info } from "lucide-react";
import { UserState } from "@/store/slices/userSlice";
import {
  CREDITS_PER_FILE_WITH_OUR_API,
  CREDITS_PER_FILE_WITH_USER_API,
  CREDITS_PER_FILE_WITH_USER_VISION_API,
  CREDITS_PER_FILE_WITH_VISION_API,
} from "@/config/api";
import { motion } from "framer-motion";

const UserDetailsUI = ({ user }: { user: UserState }) => {
  const getApiStatus = () => {
    if (user.data?.geminiApiKey && user.data.openAiApiKey) {
      return `Yes (${user.data.preferredApi})`;
    } else if (user.data?.geminiApiKey) {
      return "Yes (Gemini)";
    } else if (user.data?.openAiApiKey) {
      return "Yes (OpenAI)";
    }
    return "No";
  };

  const getCredits = () => {
    if (user.data?.geminiApiKey || user.data?.openAiApiKey) {
      return user.data?.useAiVision
        ? CREDITS_PER_FILE_WITH_USER_VISION_API
        : CREDITS_PER_FILE_WITH_USER_API;
    }
    return user.data?.useAiVision
      ? CREDITS_PER_FILE_WITH_VISION_API
      : CREDITS_PER_FILE_WITH_OUR_API;
  };

  return (
    <div className="relative mt-8 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
      <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
      <div className="relative">
        <motion.h2
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mb-6 bg-gradient-to-r from-white to-white/60 bg-clip-text text-2xl font-bold text-transparent"
        >
          Usage Details
        </motion.h2>
        <div className="flex flex-wrap items-center gap-4 justify-between">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="group flex items-center gap-4"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4355ff]/20 transition-transform duration-300 group-hover:scale-110">
              <Shield className="h-6 w-6 text-[#4355ff]" />
            </div>
            <div>
              <p className="text-sm font-medium text-white/60">Own API</p>
              <p className="text-lg font-semibold text-white">
                {getApiStatus()}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="group flex items-center gap-4"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#22c55e]/20 transition-transform duration-300 group-hover:scale-110">
              <Eye className="h-6 w-6 text-[#22c55e]" />
            </div>
            <div>
              <p className="text-sm font-medium text-white/60">Vision</p>
              <p className="text-lg font-semibold text-white">
                {user.data?.useAiVision ? "Enabled" : "Disabled"}
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="group flex items-center gap-4"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#ff3d79]/20 transition-transform duration-300 group-hover:scale-110">
              <CreditCard className="h-6 w-6 text-[#ff3d79]" />
            </div>
            <div>
              <p className="text-sm font-medium text-white/60">
                Credits per Image
              </p>
              <p className="text-lg font-semibold text-white">{getCredits()}</p>
            </div>
          </motion.div>

          {!user.data?.useAiVision && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.4 }}
              className="flex items-start gap-3 rounded-lg border border-white/5 bg-white/5 p-4 backdrop-blur-sm"
            >
              <Info className="mt-0.5 h-5 w-5 text-white/40" />
              <p className="text-sm text-white/60">
                Without vision enabled, only the filename will be used to
                generate metadata.
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserDetailsUI;
