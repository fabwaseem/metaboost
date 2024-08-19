"use client";
import React, { useEffect, useRef, useState } from "react";
import { Button } from "../ui/button";
import { Generator, PostData } from "@/types";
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
import FileMetadata from "./FileMetadataPreview";
import { useAppDispatch } from "@/store/useRedux";
import { fetchUserData, updateUserData } from "@/store/slices/userSlice";
import { Parser } from "json2csv";

const CreateForm = () => {
  const dispatch = useAppDispatch();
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
  const [selectedGenerator, setSelectedGenerator] = useState<Generator | null>(
    null,
  );

  useEffect(() => {
    if (postData.generatorId) {
      const generator = generators.find((g) => g.id === postData.generatorId);
      setSelectedGenerator(generator || null);
    }
  }, [postData.generatorId]);

  const handleGenerate = async () => {
    if (postData.files.length > 500) {
      toast.error("You can only process 500 files at a time");
      return;
    }
    setIsGenerating(true);
    setCurrentStep(3);
    // get only id and name
    const files = postData.files.map((file) => {
      return {
        id: file.id,
        filename: file.filename,
        title: file.title,
      };
    });

    const data = {
      generatorId: postData.generatorId,
      numKeywords: postData.numKeywords,
      files,
    };

    const res = await apiCall("POST", "/api/generate", data);
    if (res && res.success) {
      setProgress({
        total: postData.files.length,
        processed: 0,
        success: 0,
        error: 0,
      });
      setTimeout(() => checkTaskStatus(res.taskId), TASK_FETCH_INTERVAL);
    } else {
      setIsGenerating(false);
      setCurrentStep(2);
    }
  };

  const checkTaskStatus = async (taskId: string): Promise<void> => {
    const data = await apiCall("GET", `/api/task?taskId=${taskId}`);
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
        setIsGenerating(false);
        dispatch(updateUserData());
        toast.success("Processing completed");
      } else if (status === "FAILED") {
        toast.error("Task processing failed");
      } else {
        setTimeout(() => checkTaskStatus(taskId), TASK_FETCH_INTERVAL);
      }
    }
  };

  const handleDownload = async () => {
    const metadata = postData.files.map((file) => file.metadata) as any;
    console.log(metadata);
    const generator = selectedGenerator;

    if (!generator) {
      toast.error("Something went wrong, please try again");
      return;
    }

    const processedMetadata = metadata.map((m: any) => {
      const processedItem: { [key: string]: any } = {};

      generator.csvRequirements.structure.forEach((field) => {
        if (field === "Categories") {
          processedItem[field] = m[field]
            ? m[field]
                .map(
                  (catId: number) =>
                    generator.categories?.find((c) => c.id === catId)?.name,
                )
                .filter(Boolean)
                .join(", ")
            : "";
        } else if (field === "Category") {
          processedItem[field] =
            generator.categories?.find((c) => c.id === m[field])?.name || "";
        } else if (field === "Keywords") {
          // Join keywords with commas, without quotes
          processedItem[field] = Array.isArray(m[field])
            ? m[field].join(", ")
            : m[field];
        } else {
          processedItem[field] = m[field] || "";
        }
      });

      return processedItem;
    });

    const fields = generator.csvRequirements.structure;
    const opts = {
      fields,
      delimiter: generator.csvRequirements.delimiter,
      quote: "",
    };

    try {
      const parser = new Parser(opts);
      const csv = parser.parse(processedMetadata);

      const escapedCsv = csv
        .split("\n")
        .map((row) =>
          row
            .split(generator.csvRequirements.delimiter)
            .map((field) =>
              field.includes(generator.csvRequirements.delimiter)
                ? `"${field}"`
                : field,
            )
            .join(generator.csvRequirements.delimiter),
        )
        .join("\n");

      const blob = new Blob([escapedCsv], { type: "text/csv;charset=utf-8;" });
      saveAs(blob, "metadata.csv");
      toast.success("Download Started");
    } catch (err) {
      console.error(err);
      toast.error("Error generating CSV");
    }
  };

  return (
    <div className="flex flex-1 flex-col mt-5">
      <div className="flex-1">
        {currentStep === 1 && (
          <Generators postData={postData} setPostData={setPostData} />
        )}

        {currentStep === 2 && (
          <Uploader postData={postData} setPostData={setPostData} />
        )}

        {currentStep === 3 && (
          <>
            <p className="text-lg font-medium text-muted-foreground">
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
                  {postData.files.map((file, index) => (
                    <FileMetadata
                      key={index}
                      file={file}
                      postData={postData}
                      setPostData={setPostData}
                      generator={selectedGenerator as Generator}
                    />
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
                setPostData((prev) => {
                  return {
                    ...prev,
                    files: [],
                  };
                });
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
