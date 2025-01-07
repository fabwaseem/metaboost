"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { apiCall } from "@/lib/api";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { AiApi } from "@prisma/client";
import { useAppDispatch, useAppSelector } from "@/store/useRedux";
import { Switch } from "@/components/ui/switch";
import { updateUserData } from "@/store/slices/userSlice";
import { Info, Settings2 } from "lucide-react";
import {
  CREDITS_PER_FILE_WITH_USER_VISION_API,
  CREDITS_PER_FILE_WITH_VISION_API,
} from "@/config/api";
import { motion } from "framer-motion";

const SettingsPage = () => {
  const user = useAppSelector((state) => state.user);
  const dispatch = useAppDispatch();
  const [isLoaded, setIsLoaded] = useState(false);
  const [formData, setFormData] = useState({
    openAiApiKey: user.data?.openAiApiKey || "",
    geminiApiKey: user.data?.geminiApiKey || "",
    preferredApi: user.data?.preferredApi || "OPENAI",
    useAiVision: user.data?.useAiVision || false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoaded(true);
    try {
      const res = await apiCall("POST", "/api/user/settings", formData);
      if (res?.success) {
        toast.success(res.msg);
        dispatch(updateUserData());
      }
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("An error occurred while saving settings");
    } finally {
      setIsLoaded(false);
    }
  };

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
            <Settings2 className="h-6 w-6 text-[#4355ff]" />
          </div>
          <div>
            <h1 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-4xl font-bold tracking-tight text-transparent">
              Settings
            </h1>
            <p className="mt-2 text-white/60">
              Only add the API keys if you want to use your own API keys
            </p>
          </div>
        </div>
      </motion.div>

      <motion.form
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        onSubmit={handleSubmit}
        className="flex flex-1 flex-col gap-6"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
          <div className="relative">
            <h3 className="text-xl font-semibold text-white">OpenAI API Key</h3>
            <div className="flex items-center gap-10">
              <div className="flex-1">
                <p className="mt-2 text-white/60">
                  Enter your OpenAI API key here
                </p>
                <Input
                  type="text"
                  value={formData.openAiApiKey}
                  onChange={(e) =>
                    setFormData({ ...formData, openAiApiKey: e.target.value })
                  }
                  placeholder="Enter your OpenAI API key"
                  className="mt-4 border-white/10 bg-white/5 text-white placeholder:text-white/40"
                />
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
          <div className="relative">
            <h3 className="text-xl font-semibold text-white">Gemini API Key</h3>
            <p className="mt-2 text-white/60">Enter your Gemini API key here</p>
            <Input
              type="text"
              value={formData.geminiApiKey}
              onChange={(e) =>
                setFormData({ ...formData, geminiApiKey: e.target.value })
              }
              placeholder="Enter your Gemini API key"
              className="mt-4 border-white/10 bg-white/5 text-white placeholder:text-white/40"
            />
          </div>
        </motion.div>

        {formData.openAiApiKey && formData.geminiApiKey && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
            <div className="relative">
              <h3 className="text-xl font-semibold text-white">
                Preferred API
              </h3>
              <p className="mt-2 text-white/60">
                Select your preferred API when both keys are present
              </p>
              <div className="mt-4">
                <Select
                  defaultValue={user.data?.preferredApi || "OPENAI"}
                  onValueChange={(value) => {
                    setFormData({ ...formData, preferredApi: value as AiApi });
                  }}
                >
                  <SelectTrigger className="border-white/10 bg-white/5 text-white">
                    <SelectValue placeholder="Select API" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="OPENAI">OpenAI</SelectItem>
                    <SelectItem value="GEMINI">Gemini</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
          <div className="relative">
            <h3 className="text-xl font-semibold text-white">
              Use AI Vision (new)
            </h3>
            <p className="mt-2 text-white/60">
              Enable AI Vision to get best results
            </p>
            <div className="mt-4">
              <Switch
                checked={formData.useAiVision}
                onCheckedChange={(checked) => {
                  setFormData({
                    ...formData,
                    useAiVision: checked,
                  });
                }}
              />
            </div>
            {formData.useAiVision && (
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-[#4355ff]/20 bg-[#4355ff]/10 p-3">
                <Info className="h-5 w-5 text-[#4355ff]" />
                <p className="text-sm text-white/80">
                  Using AI Vision will cost you{" "}
                  <strong className="text-white">
                    {CREDITS_PER_FILE_WITH_VISION_API}
                  </strong>{" "}
                  credits per file and{" "}
                  <strong className="text-white">
                    {CREDITS_PER_FILE_WITH_USER_VISION_API}
                  </strong>{" "}
                  if you use your own API key.
                </p>
              </div>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-auto flex justify-end"
        >
          <Button
            type="submit"
            size="lg"
            disabled={isLoaded}
            className="bg-gradient-to-r from-[#4355ff] to-[#ff3d79] hover:from-[#4355ff]/90 hover:to-[#ff3d79]/90"
          >
            {isLoaded ? "Saving..." : "Save Changes"}
          </Button>
        </motion.div>
      </motion.form>
    </>
  );
};

export default SettingsPage;
