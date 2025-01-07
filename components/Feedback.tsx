"use client";
import React, { useState } from "react";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form";
import { Input } from "./ui/input";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import toast from "react-hot-toast";
import { Button } from "./ui/button";
import { CircleDashedIcon, MessageCircle, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { apiCall } from "@/lib/api";

const items = [
  {
    id: "IMPROVEMENT",
    label: "Improvement 👍",
  },
  {
    id: "INTEGRATION",
    label: "Integrations 🔗",
  },
  {
    id: "STYLING",
    label: "Styling 🎨",
  },
  {
    id: "MISC",
    label: "Misc 🤷",
  },
  {
    id: "BUG",
    label: "Bug Report 🐛",
  },
  {
    id: "FEATURE",
    label: "Feature Request 🚀",
  },
] as const;

const Feedback = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const formSchema = z.object({
    title: z.string().min(1, {
      message: "Please write a short title",
    }),
    description: z.string().max(500, {
      message: "Please write a description less than 500 characters",
    }),
    type: z.array(z.string()),
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: "",
      description: "",
      type: [],
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    console.log(values);
    const data = await apiCall("POST", "/api/feedback", values);
    if (data.success) {
      toast.success(data.msg);
      form.reset();
    } else {
      toast.error(data.msg);
    }
    setIsLoading(false);
  }

  return (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="group fixed bottom-5 right-5 flex h-12 items-center gap-2 overflow-hidden rounded-full border border-white/10 bg-white/5 px-3 text-white backdrop-blur-sm transition-all hover:border-white/20 hover:bg-white/10"
        >
          <div className="relative">
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#4355ff]/20 to-[#ff3d79]/20 blur" />
            <MessageCircle className="relative h-6 w-6 text-[#4355ff]" />
          </div>
          <span className="max-w-0 overflow-hidden transition-all duration-500 ease-linear group-hover:max-w-xs">
            Feedback
          </span>
        </motion.button>
      </DrawerTrigger>

      <DrawerContent className="left-auto right-0 top-0 mt-0 h-screen max-w-[400px] border-l border-white/10 bg-[#030014] p-0">
        <div className="relative h-full overflow-auto">
          {/* Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(3,0,20,0)_0%,rgba(3,0,20,0.7)_50%,rgba(3,0,20,0.9)_100%)]" />
            <div className="absolute inset-0 opacity-20">
              <div className="absolute inset-0 bg-[linear-gradient(45deg,#ffffff10_1px,transparent_1px)] bg-[length:32px_32px]" />
              <div className="absolute inset-0 bg-[linear-gradient(-45deg,#ffffff10_1px,transparent_1px)] bg-[length:32px_32px]" />
            </div>
          </div>

          <div className="relative">
            <DrawerHeader className="p-6 pb-0">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#4355ff]/20">
                  <Sparkles className="h-5 w-5 text-[#4355ff]" />
                </div>
                <div>
                  <DrawerTitle className="bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-xl font-bold text-transparent">
                    Share Your Thoughts
                  </DrawerTitle>
                  <DrawerDescription className="text-left text-zinc-400">
                    Help us improve MetaBoost for everyone
                  </DrawerDescription>
                </div>
              </div>
            </DrawerHeader>

            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex h-full flex-col space-y-6 p-6"
              >
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-zinc-200">Title</FormLabel>
                      <FormControl>
                        <Input
                          type="text"
                          placeholder="Your problem or idea in a few words"
                          className="border-white/10 bg-white/5 text-white placeholder:text-zinc-500 focus:border-[#4355ff]/50 focus:ring-0 focus:ring-[#4355ff]/20"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-zinc-200">
                        Description
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Why your idea is useful, who would benefit and how it should work?"
                          className="min-h-[120px] border-white/10 bg-white/5 text-white placeholder:text-zinc-500 focus:border-[#4355ff]/50 focus:ring-0 focus:ring-[#4355ff]/20"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="type"
                  render={() => (
                    <FormItem>
                      <div className="mb-4">
                        <FormLabel className="text-zinc-200">
                          Choose up to 3 Topics (optional)
                        </FormLabel>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {items.map((item) => (
                          <FormField
                            key={item.id}
                            control={form.control}
                            name="type"
                            render={({ field }) => {
                              return (
                                <FormItem
                                  key={item.id}
                                  className="flex w-max flex-row items-center space-x-3 space-y-0"
                                >
                                  <FormControl>
                                    <div>
                                      <Checkbox
                                        checked={field.value?.includes(item.id)}
                                        id={item.id}
                                        onCheckedChange={(checked) => {
                                          if (
                                            checked &&
                                            form.getValues("type").length < 3
                                          ) {
                                            field.onChange([
                                              ...field.value,
                                              item.id,
                                            ]);
                                          } else {
                                            field.onChange(
                                              field.value?.filter(
                                                (value) => value !== item.id,
                                              ),
                                            );
                                          }
                                        }}
                                        className="hidden"
                                      />
                                      <label
                                        htmlFor={item.id}
                                        className={`cursor-pointer rounded-full border px-3 py-1.5 text-sm transition-colors ${form.getValues("type").includes(item.id) ? "border-[#4355ff] bg-[#4355ff]/10 text-[#4355ff]" : "border-white/10 text-zinc-400 hover:border-white/20"}`}
                                      >
                                        {item.label}
                                      </label>
                                    </div>
                                  </FormControl>
                                </FormItem>
                              );
                            }}
                          />
                        ))}
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="mt-auto flex gap-3 border-t border-white/10 pt-6">
                  <DrawerClose asChild>
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1 border-white/10 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                      size={"lg"}
                    >
                      Cancel
                    </Button>
                  </DrawerClose>
                  <Button
                    type="submit"
                    size={"lg"}
                    className="flex-1 bg-gradient-to-r from-[#4355ff] to-[#ff3d79] hover:from-[#4355ff]/90 hover:to-[#ff3d79]/90"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <CircleDashedIcon className="h-5 w-5 animate-spin" />
                    ) : (
                      "Submit"
                    )}
                  </Button>
                </div>
              </form>
            </Form>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default Feedback;
