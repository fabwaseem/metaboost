"use client";
import { MAX_FILES, TASK_FETCH_INTERVAL } from "@/config/api";
import { generators } from "@/config/app";
import { apiCall } from "@/lib/api";
import { handleDownload, uploadMultipleImages } from "@/lib/utils";
import { updateUserData } from "@/store/slices/userSlice";
import { useAppDispatch, useAppSelector } from "@/store/useRedux";
import { ExtendedFile, Generator, PostData } from "@/types";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { Button } from "../ui/button";
import FileMetadata from "./FileMetadataPreview";
import Generators from "./Generators";
import Uploader from "./Uploader";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Download, Loader2, Plus } from "lucide-react";
import { Progress } from "../ui/progress";

const CreateForm = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.user);
  const [currentStep, setCurrentStep] = useState(1);
  const [postData, setPostData] = useState<PostData>({
    generatorId: 1,
    numKeywords: 25,
    titleChars: 100,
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
    const generator = generators.find((g) => g.id === postData.generatorId);
    if (!generator) {
      toast.error("Invalid generator");
      return;
    }
    if (postData.files.length > MAX_FILES) {
      toast.error(`You can only process ${MAX_FILES} files at a time`);
      return;
    }
    setIsGenerating(true);
    setCurrentStep(3);
    // get only id and name
    let uploadedFiles: ExtendedFile[] = [];
    if (user.data?.useAiVision) {
      uploadedFiles = await uploadMultipleImages(postData.files);
      setPostData((prev) => {
        return {
          ...prev,
          files: uploadedFiles,
        };
      });
    } else {
      uploadedFiles = postData.files;
    }

    const files = uploadedFiles.map((file) => {
      return {
        id: file.id,
        filename: file.filename,
        title: file.title,
        url: file.url,
      };
    });

    const data = {
      generatorId: postData.generatorId,
      numKeywords: postData.numKeywords,
      titleChars: postData.titleChars,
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

  const startDownload = async () => {
    const metadata = postData.files.map((file) => file.metadata) as any;
    handleDownload({ metadata, generator: selectedGenerator as Generator });
  };

  return (
    <div className="relative flex min-h-[calc(100vh-200px)] flex-col">
      <div className="flex-1">
        {currentStep === 1 && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <Generators postData={postData} setPostData={setPostData} />
          </motion.div>
        )}

        {currentStep === 2 && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <Uploader postData={postData} setPostData={setPostData} />
          </motion.div>
        )}

        {currentStep === 3 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
              <div className="relative">
                <h2 className="text-xl font-semibold text-white">
                  {completed
                    ? "Processing Complete"
                    : `Processing ${progress.total} Files`}
                </h2>
                <p className="mt-2 text-zinc-400">
                  {completed
                    ? "Your files are ready to download"
                    : "Please wait while we process your files..."}
                </p>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between text-sm text-zinc-400">
                    <span>Progress</span>
                    <span>
                      {progress.processed > 0
                        ? Math.floor(
                            (progress.processed / progress.total) * 100,
                          )
                        : 0}
                      %
                    </span>
                  </div>
                  <Progress
                    value={(progress.processed / progress.total) * 100}
                    className="h-2 bg-white/10"
                  />
                  <div className="flex justify-between text-sm">
                    <span className="text-zinc-400">
                      Processed: {progress.processed}/{progress.total}
                    </span>
                    <span className="text-[#4355ff]">
                      Success:{" "}
                      {
                        postData.files.filter(
                          (f) => f.metadata?.status === true,
                        ).length
                      }
                    </span>
                    <span className="text-[#ff3d79]">
                      Error:{" "}
                      {
                        postData.files.filter(
                          (f) => f.metadata?.status === false,
                        ).length
                      }
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
              <div className="relative max-h-[calc(100vh-450px)] overflow-y-auto p-6">
                <h3 className="mb-6 text-xl font-semibold text-white">Files</h3>
                <div className="space-y-4">
                  {postData.files.map((file, index) => (
                    <FileMetadata
                      key={index}
                      file={file}
                      postData={postData}
                      setPostData={setPostData}
                      generator={selectedGenerator as Generator}
                    />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="sticky bottom-5 mt-8 flex items-center justify-end gap-3 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
      >
        {currentStep > 1 && currentStep < 3 && (
          <Button
            onClick={() => setCurrentStep(currentStep - 1)}
            size="lg"
            variant="outline"
            className="border-white/10 bg-white/5 text-white hover:bg-white/10"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
        )}

        {currentStep < 2 && (
          <Button
            onClick={() => setCurrentStep(currentStep + 1)}
            size="lg"
            className="bg-gradient-to-r from-[#4355ff] to-[#ff3d79] hover:from-[#4355ff]/90 hover:to-[#ff3d79]/90"
          >
            Next
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}

        {currentStep === 2 && (
          <Button
            size="lg"
            disabled={postData.files.length === 0}
            onClick={handleGenerate}
            className="bg-gradient-to-r from-[#4355ff] to-[#ff3d79] hover:from-[#4355ff]/90 hover:to-[#ff3d79]/90"
          >
            {isGenerating ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                Generate
                <ArrowRight className="ml-2 h-4 w-4" />
              </>
            )}
          </Button>
        )}

        {currentStep === 3 && (
          <>
            <Button
              onClick={() => {
                setCurrentStep(1);
                setPostData((prev) => ({
                  ...prev,
                  files: [],
                }));
                setCompleted(false);
              }}
              size="lg"
              variant="outline"
              className="border-white/10 bg-white/5 text-white hover:bg-white/10"
            >
              <Plus className="mr-2 h-4 w-4" />
              Generate More
            </Button>
            <Button
              size="lg"
              disabled={
                postData.files.length === 0 || isGenerating || !completed
              }
              onClick={startDownload}
              className="bg-gradient-to-r from-[#4355ff] to-[#ff3d79] hover:from-[#4355ff]/90 hover:to-[#ff3d79]/90"
            >
              <Download className="mr-2 h-4 w-4" />
              Download
            </Button>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default CreateForm;
