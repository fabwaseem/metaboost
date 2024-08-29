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
import { useAppSelector } from "@/store/useRedux";
import { Switch } from "@/components/ui/switch";

const SettingsPage = () => {
  const user = useAppSelector((state) => state.user);
  const [isLoaded, setIsLoaded] = useState(false);
  const [openAiApiKey, setOpenAiApiKey] = useState(
    user.data?.openAiApiKey || "",
  );
  const [geminiApiKey, setGeminiApiKey] = useState(
    user.data?.geminiApiKey || "",
  );
  const [preferredApi, setPreferredApi] = useState<AiApi>("OPENAI");
  const [useAiVision, setUseAiVision] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoaded(true);
    const data = { openAiApiKey, geminiApiKey, preferredApi, useAiVision };
    try {
      const res = await apiCall("POST", "/api/user/settings", data);
      if (res?.success) {
        toast.success(res.msg);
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
      <h1 className="text-5xl font-semibold">Settings</h1>
      <p className="mt-2 text-muted-foreground">
        Only add the API keys if you want to use your own API keys.
      </p>
      <form onSubmit={handleSubmit} className="mt-8 grid gap-6">
        <div className="rounded-2xl bg-muted p-5">
          <h3 className="font-semibold">OpenAI API Key</h3>
          <p className="mt-2 text-muted-foreground">
            Enter your OpenAI API key here
          </p>
          <Input
            type="text"
            value={openAiApiKey + ""}
            onChange={(e) => setOpenAiApiKey(e.target.value)}
            placeholder="Enter your OpenAI API key"
            className="mt-2 bg-white"
          />
        </div>
        <div className="rounded-2xl bg-muted p-5">
          <h3 className="font-semibold">Gemini API Key</h3>
          <p className="mt-2 text-muted-foreground">
            Enter your Gemini API key here
          </p>
          <Input
            type="text"
            value={geminiApiKey + ""}
            onChange={(e) => setGeminiApiKey(e.target.value)}
            placeholder="Enter your Gemini API key"
            className="mt-2 bg-white"
          />
        </div>
        {openAiApiKey && geminiApiKey && (
          <div className="rounded-2xl bg-muted p-5">
            <h3 className="font-semibold">Preferred API</h3>
            <p className="mt-2 text-muted-foreground">
              Select your preferred API when both keys are present
            </p>
            <Select
              defaultValue={user.data?.preferredApi || "OPENAI"}
              onValueChange={(value) => setPreferredApi(value as AiApi)}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select API" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="OPENAI">OpenAI</SelectItem>
                <SelectItem value="GEMINI">Gemini</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )}
        {/* <div className="rounded-2xl bg-muted p-5">
          <h3 className="font-semibold">Use AI Vision</h3>
          <p className="mt-2 text-muted-foreground">
            Enable AI Vision to get best results
          </p>
          <Switch />
        </div> */}
        <div className="flex justify-end">
          <Button type="submit" size="lg" disabled={isLoaded}>
            Save
          </Button>
        </div>
      </form>
    </>
  );
};

export default SettingsPage;
