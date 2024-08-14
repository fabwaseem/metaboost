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
import { cn, saveAs } from "@/lib/utils";
import { generators } from "@/config/app";
import Papa from "papaparse";
import { apiCall } from "@/lib/api";

const CreateForm = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [postData, setPostData] = useState<PostData>({
    generatorId: 1,
    numKeywords: 25,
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

    // get only id and name
    const files = postData.files.map((file) => {
      return {
        id: file.id,
        name: file.name,
      };
    });

    const data = {
      generatorId: postData.generatorId,
      numKeywords: postData.numKeywords,
      files,
    };

    const res = await apiCall("POST", "/api/generate", data);
    if (res && res.success) {
      setCurrentStep(3);
      setProgress({
        total: postData.files.length,
        processed: 0,
        success: 0,
        error: 0,
      });
      checkTaskStatus(res.taskId);
    }
  };

  const checkTaskStatus = async (taskId: string): Promise<void> => {
    const data = await apiCall("GET", `/api/task?taskId=${taskId}`);
    if (data.success) {
      const { status, progress, result } = data.task as any;
      console.log({ result });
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
        setIsGenerating(false);
        toast.success("Processing completed");
      } else if (status === "FAILED") {
        toast.error("Task processing failed");
      } else {
        setTimeout(() => checkTaskStatus(taskId), TASK_FETCH_INTERVAL);
      }
    }
  };

  const handleDownload = async () => {
    const metadata = postData.files.map((file) => file.metadata);
    // remove status field
    metadata.forEach((m) => {
      delete m.status;
    });
    const generator = generators.find((g) => g.id === postData.generatorId);

    if (!generator) {
      toast.error("Something went wrong, please try again");
      return;
    }

    // metadata.Categories add name instead of id
    metadata.forEach((m) => {
      if (m.Categories) {
        m.Categories = m.Categories.map((cat) => {
          if (generator?.categories) {
            return generator?.categories.find((c) => c.id === cat)?.name;
          }
        });
      }
    });
    // Create CSV file with headers and metadata
    const csv = Papa.unparse(metadata, {
      header: true,
      delimiter: generator.csvRequirements.delimiter,
    });

    const blob = new Blob([csv], { type: "text/csv" });
    saveAs(blob, "metadata.csv");
    toast.success("Download Started");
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
              {completed
                ? `Processing completed, you can download the files now`
                : `Processing  ${progress.total} files, please wait...`}
            </p>
            <div className="mt-8 space-y-6">
              <div className="rounded-lg bg-white p-6 shadow">
                <div className="flex items-center justify-between">
                  <h3 className="mb-4 text-lg font-semibold">Progress</h3>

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
                        className={cn(
                          "rounded-lg object-cover shadow-sm",
                          file.metadata.status ? "size-32" : "size-16",
                        )}
                      />
                      <div className="flex-grow space-y-2">
                        {file.metadata?.status === null ? (
                          <>
                            <span className="block text-sm font-medium text-gray-700">
                              Processing...
                            </span>
                          </>
                        ) : file.metadata?.status ? (
                          <>
                            {file.metadata?.Title && (
                              <span className="block text-lg font-semibold text-gray-700">
                                {file.metadata?.Title}
                              </span>
                            )}
                            {file.metadata?.["Image Name"] && (
                              <span className="block text-lg font-semibold text-gray-700">
                                {file.metadata?.["Image Name"]}
                              </span>
                            )}
                            {file.metadata?.Description && (
                              <span className="block text-lg font-semibold text-gray-700">
                                {file.metadata?.Description}
                              </span>
                            )}
                            {file.metadata?.Keywords && (
                              <div className="flex flex-wrap gap-1 text-2xs text-gray-500">
                                {file.metadata?.Keywords.map((keyword) => (
                                  <span
                                    key={keyword}
                                    className="rounded-full bg-blue-900 px-2 py-0.5 text-white"
                                  >
                                    {keyword}
                                  </span>
                                ))}
                              </div>
                            )}
                            {file.metadata?.Category && (
                              <div className="flex flex-wrap gap-1 text-2xs text-gray-500">
                                {
                                  generators
                                    .find((g) => g.id === postData.generatorId)
                                    ?.categories?.find(
                                      (c) => c.id === file.metadata?.Category,
                                    )?.name
                                }
                              </div>
                            )}
                            {file.metadata?.Categories && (
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-sm font-medium">
                                  Categories:
                                </span>
                                {file.metadata?.Categories.map((cat) => {
                                  return (
                                    <span
                                      key={cat}
                                      className="rounded-full bg-blue-900 px-2 py-0.5 text-xs text-white"
                                    >
                                      {
                                        generators
                                          .find(
                                            (g) =>
                                              g.id === postData.generatorId,
                                          )
                                          ?.categories?.find(
                                            (c) => c.id === cat,
                                          )?.name
                                      }
                                    </span>
                                  );
                                })}
                              </div>
                            )}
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

      <div className="mt-8 flex items-center justify-end gap-5">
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
        {completed && currentStep === 3 && (
          <>
            <Button
              onClick={() => {
                setCurrentStep(1);
                setPostData({ generatorId: 1, files: [], numKeywords: 50 });
                setCompleted(false);
              }}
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
              onClick={handleDownload}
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
