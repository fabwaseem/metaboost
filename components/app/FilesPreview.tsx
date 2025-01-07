import { ExtendedFile, PostData } from "@/types";
import { Grid2X2, ListTodo, X, Edit2, Check } from "lucide-react";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { cn, formatBytes } from "@/lib/utils";
import Image from "next/image";
import { Input } from "../ui/input";
import { ScrollArea } from "../ui/scroll-area";

interface FilePreviewProps {
  postData: PostData;
  setPostData: React.Dispatch<React.SetStateAction<PostData>>;
}

const FilesPreview: React.FC<FilePreviewProps> = ({
  postData,
  setPostData,
}) => {
  const [viewMode, setViewMode] = useState<"list" | "grid">("list");
  const [editingFileId, setEditingFileId] = useState<string | null>(null);
  const [editedTitle, setEditedTitle] = useState<string>("");

  const deleteFile = (fileId: string): void => {
    setPostData((prevState) => ({
      ...prevState,
      files: prevState.files.filter((file) => file.id !== fileId),
    }));
  };

  const startEditing = (fileId: string, currentTitle: string) => {
    setEditingFileId(fileId);
    setEditedTitle(currentTitle);
  };

  const saveEditedTitle = (fileId: string) => {
    setPostData((prevState) => ({
      ...prevState,
      files: prevState.files.map((file) =>
        file.id === fileId ? { ...file, title: editedTitle } : file,
      ),
    }));
    setEditingFileId(null);
  };

  const renderFileTitle = (file: ExtendedFile) => {
    if (editingFileId === file.id) {
      return (
        <div className="flex items-center gap-2">
          <Input
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            className="flex-1 border-white/10 bg-white/5 text-white placeholder:text-white/40"
          />
          <Button
            size="icon"
            variant="secondary"
            onClick={() => saveEditedTitle(file.id)}
            aria-label="Save title"
            className="bg-[#22c55e]/20 text-[#22c55e] hover:bg-[#22c55e]/30"
          >
            <Check className="h-4 w-4" />
          </Button>
        </div>
      );
    }
    return (
      <div className="flex items-center gap-2">
        <span className="block text-base font-medium text-white">
          {file.title}
        </span>
        <Button
          size="icon"
          variant="secondary"
          onClick={() => startEditing(file.id, file.title)}
          aria-label="Edit title"
          className="h-7 w-7 bg-white/10 text-white hover:bg-white/20"
        >
          <Edit2 className="h-3.5 w-3.5" />
        </Button>
      </div>
    );
  };

  return (
    <>
      {postData.files.length > 0 && (
        <div className="mt-8 flex h-[600px] flex-col rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />

          {/* Header - Fixed */}
          <div className="relative border-b border-white/10 px-6 py-6">
            <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
              <div>
                <h4 className="text-2xl font-bold text-white">
                  Selected Files ({postData.files.length})
                </h4>
                <p className="text-sm text-white/60">
                  You can update filenames to make them more descriptive.
                </p>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-white/10 p-1.5 backdrop-blur-sm">
                <Button
                  size={"sm"}
                  variant={"ghost"}
                  onClick={() => setViewMode("list")}
                  className={cn(
                    "h-8 gap-2 px-3 text-sm text-white/60 transition-all duration-300 hover:text-white",
                    viewMode === "list" && "bg-white/20 text-white shadow-sm",
                  )}
                >
                  <ListTodo className="h-4 w-4" />
                  List
                </Button>
                <Button
                  size={"sm"}
                  variant={"ghost"}
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "h-8 gap-2 px-3 text-sm text-white/60 transition-all duration-300 hover:text-white",
                    viewMode === "grid" && "bg-white/20 text-white shadow-sm",
                  )}
                >
                  <Grid2X2 className="h-4 w-4" />
                  Grid
                </Button>
              </div>
            </div>
          </div>

          {/* Scrollable Content */}
          <ScrollArea className="relative flex-1 px-6 py-4">
            {viewMode === "list" ? (
              <ul className="space-y-3 pr-4">
                {postData.files.map((file) => (
                  <li
                    key={file.id}
                    className="group relative flex items-center gap-4 rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:bg-white/10"
                  >
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
                    <div className="relative">
                      <Image
                        src={file.url ? file.url : file.thumbnail}
                        alt={file.title}
                        width={200}
                        height={200}
                        className="h-16 w-16 rounded-xl object-cover shadow-sm"
                      />
                    </div>
                    <div className="relative flex-grow space-y-1.5">
                      {renderFileTitle(file)}
                      <span className="block text-sm text-white/40">
                        {formatBytes(file.size)}
                      </span>
                    </div>
                    <Button
                      size="icon"
                      variant="destructive"
                      onClick={() => deleteFile(file.id)}
                      className="relative h-8 w-8 rounded-full bg-[#ff3d79]/20 opacity-0 transition-all duration-300 hover:bg-[#ff3d79]/30 group-hover:opacity-100"
                      aria-label="Delete file"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <ul className="grid grid-cols-2 gap-4 pr-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {postData.files.map((file) => (
                  <li
                    key={file.id}
                    className="group relative rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
                  >
                    <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
                    <div className="relative mb-3 aspect-square overflow-hidden rounded-xl">
                      <Image
                        src={file.thumbnail}
                        alt={file.filename}
                        width={200}
                        height={200}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="relative space-y-1.5">
                      {renderFileTitle(file)}
                      <span className="block text-sm text-white/40">
                        {formatBytes(file.size)}
                      </span>
                    </div>
                    <Button
                      size="icon"
                      variant="destructive"
                      onClick={() => deleteFile(file.id)}
                      className="absolute right-2 top-2 h-8 w-8 rounded-full bg-[#ff3d79]/20 opacity-0 transition-all duration-300 hover:bg-[#ff3d79]/30 group-hover:opacity-100"
                      aria-label="Delete file"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </ScrollArea>
        </div>
      )}
    </>
  );
};

export default FilesPreview;
