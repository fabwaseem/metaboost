import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn, truncateString } from "@/lib/utils";
import { ExtendedFile, Generator, PostData } from "@/types";
import { Edit, Save, X } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { MultiSelect } from "../ui/multi-select";
import { Textarea } from "../ui/textarea";

interface FileMetadataProps {
  file: ExtendedFile;
  postData: PostData;
  setPostData: React.Dispatch<React.SetStateAction<PostData>>;
  generator: Generator;
}

const FileMetadata = ({
  file,
  postData,
  setPostData,
  generator,
}: FileMetadataProps) => {
  const [currentEditedFile, setCurrentEditedFile] =
    useState<ExtendedFile>(file);
  const [editingKeywords, setEditingKeywords] = useState("");

  const deleteFile = (fileId: string): void => {
    setPostData((prevState) => ({
      ...prevState,
      files: prevState.files.filter((file) => file.id !== fileId),
    }));
  };

  const categoriesToOptions = () => {
    if (!generator || !generator.categories) return [];
    return generator?.categories.map((category) => ({
      value: category.id.toString(),
      label: category.name,
    }));
  };

  const handleSave = () => {
    // set success true in the metadata
    const updatedFile = {
      ...currentEditedFile,
      metadata: {
        ...currentEditedFile.metadata,
        status: true,
      },
    };

    setPostData((prevState) => ({
      ...prevState,
      files: prevState.files.map((f) =>
        f.id === currentEditedFile?.id ? updatedFile : f,
      ),
    }));
  };

  return (
    <li
      key={file.id}
      className="group relative flex flex-col items-start gap-4 rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 md:flex-row md:items-center"
    >
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
      <div className="relative">
        <Image
          src={file.url ? file.url : file.thumbnail}
          alt={file.title}
          width={200}
          height={200}
          className={cn(
            "rounded-xl object-cover shadow-sm transition-all duration-300",
            file.metadata.status
              ? "h-32 w-full md:w-32"
              : "h-16 w-full md:w-16",
          )}
        />
      </div>
      <div className="relative w-full flex-grow space-y-3 2xl:pr-20">
        {file.metadata?.status === null ? (
          <div className="flex items-center gap-2 text-sm text-white/80">
            <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white/80" />
            Processing...
          </div>
        ) : file.metadata?.status ? (
          <>
            {(file.metadata?.Title ||
              file.metadata?.["Image Name"] ||
              file.metadata?.Description) && (
              <span className="line-clamp-1 block text-lg font-semibold text-white">
                {truncateString(
                  file.metadata?.Title ||
                    file.metadata?.["Image Name"] ||
                    file.metadata?.Description ||
                    "",
                  50,
                )}
              </span>
            )}
            {file.metadata?.Keywords && (
              <div className="flex flex-wrap gap-2">
                {file.metadata?.Keywords.map((keyword) => (
                  <span
                    key={keyword}
                    className="rounded-full bg-white/10 px-3 py-1 text-xs text-white backdrop-blur-sm"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            )}

            {file.metadata?.Category && (
              <div className="text-sm text-white/60">
                Category:{" "}
                <span className="text-white">
                  {
                    generator?.categories?.find(
                      (c) => c.id === file.metadata?.Category,
                    )?.name
                  }
                </span>
              </div>
            )}
            {file.metadata?.Categories && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-white/60">Categories:</span>
                {file.metadata?.Categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full bg-white/10 px-3 py-1 text-xs text-white backdrop-blur-sm"
                  >
                    {generator.categories?.find((c) => c.id === cat)?.name}
                  </span>
                ))}
              </div>
            )}
            {file.metadata?.Model && (
              <div className="text-sm text-white/60">
                Model:{" "}
                <span className="text-white">{file.metadata?.Model}</span>
              </div>
            )}
          </>
        ) : (
          <div className="flex items-center gap-2 text-sm text-[#ff3d79]">
            <X size={16} />
            Error processing file
          </div>
        )}
      </div>
      <div className="relative flex gap-2">
        <Dialog>
          <DialogTrigger asChild>
            <Button
              size="icon"
              variant="secondary"
              className="rounded-full bg-white/10 hover:bg-white/20"
              aria-label="Edit file"
              onClick={() => {
                setEditingKeywords(file.metadata.Keywords.join(", "));
                setCurrentEditedFile(file);
              }}
            >
              <Edit size={16} />
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-dark/95 max-w-2xl border border-white/10 backdrop-blur-xl">
            <DialogHeader>
              <DialogTitle className="text-xl font-bold text-white">
                Edit File Details
              </DialogTitle>
            </DialogHeader>
            {(file.metadata?.Title ||
              file.metadata?.["Image Name"] ||
              generator.csvRequirements.structure.includes("Title") ||
              generator.csvRequirements.structure.includes("Image Name")) && (
              <div>
                <label
                  className="mb-2 block text-sm font-medium text-white/60"
                  htmlFor="title"
                >
                  Title
                </label>
                <Input
                  id="title"
                  placeholder="Enter title"
                  value={
                    currentEditedFile.metadata?.Title ||
                    currentEditedFile.metadata?.["Image Name"] ||
                    ""
                  }
                  onChange={(e) => {
                    setCurrentEditedFile((prevState) => ({
                      ...prevState,
                      metadata: {
                        ...prevState.metadata,
                        ...(file.metadata?.Title
                          ? { Title: e.target.value }
                          : { "Image Name": e.target.value }),
                      },
                    }));
                  }}
                  className="border-white/10 bg-white/5 text-white placeholder:text-white/40"
                />
              </div>
            )}
            {(file.metadata?.Description ||
              generator.csvRequirements.structure.includes("Description")) && (
              <div>
                <label
                  className="mb-2 block text-sm font-medium text-white/60"
                  htmlFor="description"
                >
                  Description
                </label>
                <Textarea
                  id="description"
                  placeholder="Enter description"
                  value={currentEditedFile.metadata?.Description || ""}
                  onChange={(e) => {
                    setCurrentEditedFile((prevState) => ({
                      ...prevState,
                      metadata: {
                        ...prevState.metadata,
                        Description: e.target.value,
                      },
                    }));
                  }}
                  className="border-white/10 bg-white/5 text-white placeholder:text-white/40"
                />
              </div>
            )}
            {(file.metadata?.Keywords ||
              generator.csvRequirements.structure.includes("Keywords")) && (
              <div>
                <label
                  className="mb-2 block text-sm font-medium text-white/60"
                  htmlFor="keywords"
                >
                  Keywords
                </label>
                <Textarea
                  id="keywords"
                  placeholder="Enter keywords separated by commas"
                  value={editingKeywords}
                  onChange={(e) => {
                    const value = e.target.value;
                    setEditingKeywords(value);
                    let keywords = value.split(",").map((k) => k.trim());
                    keywords = keywords.filter((k) => k !== "");
                    setCurrentEditedFile((prevState) => ({
                      ...prevState,
                      metadata: {
                        ...prevState.metadata,
                        Keywords: keywords,
                      },
                    }));
                  }}
                  className="border-white/10 bg-white/5 text-white placeholder:text-white/40"
                />
              </div>
            )}
            {(file.metadata?.Category ||
              generator.csvRequirements.structure.includes("Category")) && (
              <div>
                <label
                  className="mb-2 block text-sm font-medium text-white/60"
                  htmlFor="category"
                >
                  Category
                </label>
                <Select
                  defaultValue={
                    currentEditedFile.metadata?.Category
                      ? currentEditedFile.metadata?.Category.toString()
                      : "1"
                  }
                  onValueChange={(value) =>
                    setCurrentEditedFile((prevState) => ({
                      ...prevState,
                      metadata: {
                        ...prevState.metadata,
                        Category: parseInt(value),
                      },
                    }))
                  }
                >
                  <SelectTrigger className="border-white/10 bg-white/5 text-white">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent className="border-white/10 bg-black/90 text-white">
                    {generator?.categories?.map((category) => (
                      <SelectItem
                        key={category.id}
                        value={category.id.toString()}
                        className="focus:bg-white/10 focus:text-white"
                      >
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            {(file.metadata?.Categories ||
              generator.csvRequirements.structure.includes("Categories")) && (
              <div>
                <label
                  className="mb-2 block text-sm font-medium text-white/60"
                  htmlFor="categories"
                >
                  Categories
                </label>
                <MultiSelect
                  options={categoriesToOptions()}
                  defaultValue={
                    currentEditedFile.metadata?.Categories
                      ? currentEditedFile.metadata?.Categories.map(
                          (c) => c?.toString() || "",
                        )
                      : []
                  }
                  onValueChange={(value) =>
                    setCurrentEditedFile((prevState) => ({
                      ...prevState,
                      metadata: {
                        ...prevState.metadata,
                        Categories: value.map((v) => parseInt(v)),
                      },
                    }))
                  }
                  variant="secondary"
                  className="border-white/10 bg-white/5"
                />
              </div>
            )}
            {(file.metadata?.Model ||
              generator.csvRequirements.structure.includes("Model")) && (
              <div>
                <label
                  className="mb-2 block text-sm font-medium text-white/60"
                  htmlFor="model"
                >
                  Model
                </label>
                <Select
                  defaultValue={
                    currentEditedFile.metadata?.Model
                      ? currentEditedFile.metadata?.Model.toString()
                      : ""
                  }
                  onValueChange={(value) =>
                    setCurrentEditedFile((prevState) => ({
                      ...prevState,
                      metadata: {
                        ...prevState.metadata,
                        Model: value,
                      },
                    }))
                  }
                >
                  <SelectTrigger className="border-white/10 bg-white/5 text-white">
                    <SelectValue placeholder="Select model" />
                  </SelectTrigger>
                  <SelectContent className="border-white/10 bg-black/90 text-white">
                    {generator?.models?.map((models) => (
                      <SelectItem
                        key={models}
                        value={models}
                        className="focus:bg-white/10 focus:text-white"
                      >
                        {models}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            <DialogClose asChild>
              <Button
                size="lg"
                className="mt-4 w-full bg-gradient-to-r from-[#4355ff] to-[#ff3d79] hover:from-[#4355ff]/90 hover:to-[#ff3d79]/90"
                onClick={handleSave}
              >
                <Save size={16} className="mr-2" />
                Save Changes
              </Button>
            </DialogClose>
          </DialogContent>
        </Dialog>
        <Button
          size="icon"
          variant="destructive"
          className="rounded-full bg-[#ff3d79]/20 hover:bg-[#ff3d79]/30"
          aria-label="Delete file"
          onClick={() => deleteFile(file.id)}
        >
          <X size={16} />
        </Button>
      </div>
    </li>
  );
};

export default FileMetadata;
