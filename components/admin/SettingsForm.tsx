"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { apiCall } from "@/lib/api";
import toast from "react-hot-toast";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

const settingsSchema = z.object({
  siteName: z.string().min(1, "Site name is required"),
  siteDescription: z.string(),
  contactEmail: z.string().email("Invalid email address"),
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

export default function SettingsForm() {
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: async () => {
      const response = await apiCall("GET", "/api/settings");
      return response;
    },
  });

  async function onSubmit(values: SettingsFormValues) {
    setIsLoading(true);
    try {
      const response = await apiCall("POST", "/api/settings", values);
      if (response.success) {
        toast.success("Settings saved successfully");
      }
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="relative rounded-xl border border-white/10 bg-gray-800/50 p-6 backdrop-blur-sm"
    >
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="siteName"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-200">Site Name</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    className="border-gray-700 bg-gray-800/50 text-white placeholder:text-gray-400"
                  />
                </FormControl>
                <FormDescription className="text-gray-400">
                  This is the name of your website.
                </FormDescription>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="siteDescription"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-200">
                  Site Description
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    className="border-gray-700 bg-gray-800/50 text-white placeholder:text-gray-400"
                  />
                </FormControl>
                <FormDescription className="text-gray-400">
                  A brief description of your website.
                </FormDescription>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="contactEmail"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="text-gray-200">Contact Email</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    className="border-gray-700 bg-gray-800/50 text-white placeholder:text-gray-400"
                  />
                </FormControl>
                <FormDescription className="text-gray-400">
                  The primary contact email for your website.
                </FormDescription>
                <FormMessage className="text-red-400" />
              </FormItem>
            )}
          />
          <Button
            type="submit"
            disabled={isLoading}
            className="bg-[#4355ff] text-white hover:bg-[#4355ff]/90"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              "Save Settings"
            )}
          </Button>
        </form>
      </Form>
    </motion.div>
  );
}
