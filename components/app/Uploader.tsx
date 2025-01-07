import { allowedFileTypes } from "@/config/app";
import { cn } from "@/lib/utils";
import { ExtendedFile, PostData } from "@/types";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload } from "lucide-react";
import { Button } from "../ui/button";
import FilesPreview from "./FilesPreview";
import imageCompression from "browser-image-compression";
import { MAX_FILES } from "@/config/api";
import { File } from "../common/icons";

interface UploaderProps {
  postData: PostData;
  setPostData: React.Dispatch<React.SetStateAction<PostData>>;
}

const Uploader = ({ postData, setPostData }: UploaderProps) => {
  const [processing, setProcessing] = useState(false);
  const [current, setCurrent] = useState(0);
  const [total, setTotal] = useState(0);
  const onDrop = useCallback((acceptedFiles: File[]) => {
    setTotal((prev) => prev + acceptedFiles.length);
    handleFiles(acceptedFiles);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: allowedFileTypes.reduce(
      (acc, fileType) => {
        acc[fileType.type] = [];
        return acc;
      },
      {} as { [key: string]: string[] },
    ),
  });

  const handleFiles = async (files: File[]) => {
    setProcessing(true);
    for (const file of files) {
      setCurrent((prev) => prev + 1);
      const id = Math.random().toString(36).substr(2, 9);
      // const thumbnail = await generateThumbnail(file);
      setPostData((prevData) => {
        return {
          ...prevData,
          files: [
            ...prevData.files,
            {
              id,
              filename: file.name,
              title: file.name.split(".")[0],
              size: file.size,
              type: file.type,
              thumbnail: "/images/place.jpg",
              file,
              metadata: {
                Title: "",
                status: null,
                Keywords: [],
              },
            },
          ],
        };
      });
    }
    setProcessing(false);
    setCurrent(0);
  };

  const generateThumbnail = async (file: File): Promise<string> => {
    try {
      const options = {
        maxSizeMB: 1,
        maxWidthOrHeight: 200,
        useWebWorker: true,
      };

      const compressedFile = await imageCompression(file, options);
      const thumbnail = URL.createObjectURL(compressedFile);

      return thumbnail;
    } catch (error) {
      console.error("Error generating thumbnail:", error);
      throw error;
    }
  };

  return (
    <>
      {/* fixed loader when processing */}
      {processing && (
        <div className="bg-dark/80 fixed left-0 top-0 z-50 flex h-full w-full items-center justify-center backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4">
            <div className="relative h-12 w-12">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#4355ff] to-[#ff3d79] opacity-20 blur-lg" />
              <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-white"></div>
            </div>
            <p className="text-white">
              Processing {current} of {total} files, please wait...
            </p>
          </div>
        </div>
      )}
      <p className="text-lg font-medium text-white/60">
        Select all your files you want to generate
      </p>
      <div
        {...getRootProps()}
        className={cn(
          "mx-auto mt-8 max-w-3xl cursor-pointer rounded-xl border-2 border-dashed backdrop-blur-sm transition-all duration-300",
          isDragActive
            ? "border-[#4355ff] bg-[#4355ff]/10"
            : "border-white/20 hover:border-white/40 hover:bg-white/5",
          postData.files.length > 0 ? "mx-auto max-w-xl p-4" : "p-10",
        )}
      >
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
        <div className="relative flex flex-col items-center justify-center gap-4">
          <input {...getInputProps()} />
          <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-white/10">
            {isDragActive ? (
              <Upload className="h-8 w-8 text-[#4355ff]" />
            ) : (
              <File className="h-8 w-8 text-white/60" />
            )}
          </div>
          <div className="space-y-2 text-center">
            <p className="text-sm text-white/60">
              {isDragActive ? (
                <span className="font-medium text-[#4355ff]">
                  Drop your files here
                </span>
              ) : (
                <>
                  <span className="font-medium text-white">
                    Drag and drop your files here
                  </span>{" "}
                  or click to browse
                </>
              )}
            </p>
            <p className="text-xs text-white/40">
              Supported formats:{" "}
              {allowedFileTypes.map((type) => type.type).join(", ")}
            </p>
            <p className="text-xs text-white/40">
              Maximum {MAX_FILES} files at a time
            </p>
          </div>
          <Button
            size={postData.files.length > 0 ? "sm" : "lg"}
            className={cn(
              "mt-4 bg-gradient-to-r from-[#4355ff] to-[#ff3d79] hover:from-[#4355ff]/90 hover:to-[#ff3d79]/90",
              postData.files.length > 0 && "text-xs",
            )}
            onClick={() => {}}
          >
            {postData.files.length > 0 ? "Add More Files" : "Browse Files"}
          </Button>
        </div>
      </div>
      <FilesPreview postData={postData} setPostData={setPostData} />
    </>
  );
};

export default Uploader;
