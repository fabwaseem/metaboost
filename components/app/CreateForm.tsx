"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { PostData } from "@/types";
import Generators from "./Generators";
import Uploader from "./Uploader";
import axios from "axios";
import { Progress } from "../ui/progress";
import Image from "next/image";
import { X } from "lucide-react";
import toast from "react-hot-toast";
import { TASK_FETCH_INTERVAL } from "@/config/api";

const CreateForm = () => {
  const [currentStep, setCurrentStep] = useState(2);
  const [postData, setPostData] = useState<PostData>({
    generatorId: 1,
    files: [],
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [progress, setProgress] = useState({
    total: 0,
    processed: 0,
    success: 0,
    error: 0,
  });

  const handleGenerate = async () => {
    setIsGenerating(true);
    setCurrentStep(3);
    setProgress({
      total: postData.files.length,
      processed: 0,
      success: 0,
      error: 0,
    });

    const res = await axios.post("/api/generate", postData);

    console.log(res.data);
    checkTaskStatus(res.data.taskId);

    setIsGenerating(false);
  };

  const checkTaskStatus = async (taskId: string): Promise<void> => {
    try {
      const response = await fetch(`/api/task?taskId=${taskId}`);
      const data = await response.json();

      if (data.success) {
        const { status, progress, result } = data.task as any;
        setProgress((prev) => ({
          ...prev,
          processed: progress,
        }));
        if (result) {
          setPostData((prev) => {
            return {
              ...prev,
              files: prev.files.map((file) => {
                const match = result.find((r: any) => r.id === file.id);
                if (match) {
                  const metadata = match.metadata;
                  return {
                    ...file,
                    metadata,
                  };
                }

                return file;
              }),
            };
          });
        }
        if (status === "COMPLETED") {
          setCompleted(true);
          toast.success("Processing completed");
        } else if (status === "FAILED") {
          toast.error("Task processing failed");
        } else {
          setTimeout(() => checkTaskStatus(taskId), TASK_FETCH_INTERVAL);
        }
      } else {
        toast.error(data.error);
      }
    } catch (error) {
      toast.error("Error checking task status");
    }
  };

  return (
    <div className="flex flex-1 flex-col">
      <div className="flex-1">
        {currentStep === 1 && (
          <Generators postData={postData} setPostData={setPostData} />
        )}

        {currentStep === 2 && (
          <Uploader postData={postData} setPostData={setPostData} />
        )}

        {currentStep === 3 && (
          <>
            <p className="mt-2 text-sm text-muted-foreground">
              Processing {postData.files.length} files, please wait...
            </p>
            <div className="mt-8 space-y-6">
              <div className="rounded-lg bg-white p-6 shadow">
                <div className="flex items-center justify-between">
                  <h3 className="mb-4 text-lg font-semibold">
                    Progress
                  </h3>

                  <div className="mb-2 flex justify-between text-sm">
                    {progress.processed > 0
                      ? Math.floor((progress.processed / progress.total) * 100)
                      : 0}
                    %
                  </div>
                </div>
                <Progress
                  value={(progress.processed / progress.total) * 100}
                  className="mb-2"
                />
                <div className="flex justify-between text-sm">
                  <span>
                    Processed: {progress.processed}/{progress.total}
                  </span>
                  <span className="text-green-500">
                    Success:{" "}
                    {
                      postData.files.filter((f) => f.metadata?.status === true)
                        .length
                    }
                  </span>
                  <span className="text-red-500">
                    Error:{" "}
                    {
                      postData.files.filter((f) => f.metadata?.status === false)
                        .length
                    }
                  </span>
                </div>
              </div>

              <div className="max-h-[calc(100vh-530px)] overflow-y-auto rounded-lg bg-white p-6 shadow">
                <h3 className="mb-4 text-lg font-semibold">Files</h3>
                <ul className="space-y-3">
                  {postData.files.map((file) => (
                    <li
                      key={file.id}
                      className="group flex items-center gap-4 rounded-lg bg-gray-50 p-4 shadow-sm transition-all duration-300 hover:shadow-md"
                    >
                      <Image
                        src={file.thumbnail}
                        alt={file.name}
                        width={200}
                        height={200}
                        className="h-16 w-16 rounded-lg object-cover shadow-sm"
                      />
                      <div className="flex-grow">
                        {file.metadata?.status === null ? (
                          <>
                            <span className="block text-sm font-medium text-gray-700">
                              Processing...
                            </span>
                          </>
                        ) : file.metadata?.status ? (
                          <>
                            <span className="block text-sm font-medium text-gray-700">
                              Title: {file.metadata?.title}
                            </span>
                            <span className="text-xs text-gray-500">
                              Keywords: {file.metadata?.keywords.join(", ")}
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="block text-sm font-medium text-gray-700">
                              Error processing file
                            </span>
                          </>
                        )}
                      </div>
                      <Button
                        size="icon-sm"
                        variant="destructive"
                        className="rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        aria-label="Delete file"
                      >
                        <X />
                      </Button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="flex items-center justify-end gap-5">
        {currentStep > 1 && currentStep < 3 && (
          <Button
            onClick={() => setCurrentStep(currentStep - 1)}
            size={"lg"}
            variant={"secondary"}
          >
            Back
          </Button>
        )}

        {currentStep < 2 && currentStep < 3 && (
          <Button onClick={() => setCurrentStep(currentStep + 1)} size={"lg"}>
            Next
          </Button>
        )}

        {currentStep === 2 && (
          <Button
            size={"lg"}
            disabled={postData.files.length === 0}
            onClick={handleGenerate}
          >
            Generate
          </Button>
        )}
        {completed && (
          <>
            <Button
              onClick={() => setCurrentStep(1)}
              size={"lg"}
              variant={"secondary"}
            >
              Generate More
            </Button>
            <Button
              size={"lg"}
              disabled={
                postData.files.length === 0 || isGenerating || !completed
              }
            >
              Download
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default CreateForm;
