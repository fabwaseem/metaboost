import { generators } from "@/config/app";
import { cn, truncateString } from "@/lib/utils";
import { ExtendedFile, PostData } from "@/types";
import Image from "next/image";
import React, { useState } from "react";
import { Button } from "../ui/button";
import { X, Edit, Save } from "lucide-react";
import { Input } from "../ui/input";
import { FormLabel } from "../ui/form";
import { Textarea } from "../ui/textarea";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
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
import { MultiSelect } from "../ui/multi-select";

interface FileMetadataProps {
  file: ExtendedFile;
  postData: PostData;
  setPostData: React.Dispatch<React.SetStateAction<PostData>>;
}

const FileMetadata = ({ file, postData, setPostData }: FileMetadataProps) => {
  const deleteFile = (fileId: string): void => {
    setPostData((prevState) => ({
      ...prevState,
      files: prevState.files.filter((file) => file.id !== fileId),
    }));
  };

  const categoriesToOptions = () => {
    const generator = generators.find((g) => g.id === postData.generatorId);
    if (!generator || !generator.categories) return [];
    return generator?.categories.map((category) => ({
      value: category.id.toString(),
      label: category.name,
    }));
  };

  return (
    <li
      key={file.id}
      className="group relative flex flex-col items-start gap-4 rounded-lg bg-gray-50 p-4 shadow-sm transition-all duration-300 hover:shadow-md md:flex-row md:items-center"
    >
      <Image
        src={file.thumbnail}
        alt={file.name}
        width={200}
        height={200}
        className={cn(
          "rounded-lg object-cover shadow-sm",
          file.metadata.status ? "h-32 w-full md:w-32" : "h-16 w-full md:w-16",
        )}
      />
      <div className="w-full flex-grow space-y-2 2xl:pr-20">
        {file.metadata?.status === null ? (
          <span className="block text-sm font-medium text-gray-700">
            Processing...
          </span>
        ) : file.metadata?.status ? (
          <>
            {(file.metadata?.Title ||
              file.metadata?.["Image Name"] ||
              file.metadata?.Description) && (
              <span className="line-clamp-1 block text-lg font-semibold text-gray-700">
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
              <div className="text-xs text-gray-500">
                Category:{" "}
                {
                  generators
                    .find((g) => g.id === postData.generatorId)
                    ?.categories?.find((c) => c.id === file.metadata?.Category)
                    ?.name
                }
              </div>
            )}
            {file.metadata?.Categories && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium">Categories:</span>
                {file.metadata?.Categories.map((cat) => (
                  <span
                    key={cat}
                    className="rounded-full bg-blue-900 px-2 py-0.5 text-xs text-white"
                  >
                    {
                      generators
                        .find((g) => g.id === postData.generatorId)
                        ?.categories?.find((c) => c.id === cat)?.name
                    }
                  </span>
                ))}
              </div>
            )}
          </>
        ) : (
          <span className="block text-sm font-medium text-red-500">
            Error processing file
          </span>
        )}
      </div>
      <div className="absolute right-4 top-4 flex gap-2">
        <Dialog>
          <DialogTrigger asChild>
            <Button
              size="icon-sm"
              variant="secondary"
              className="rounded-full"
              aria-label="Edit file"
            >
              <Edit size={16} />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Edit File Details</DialogTitle>
            </DialogHeader>
            {(file.metadata?.Title || file.metadata?.["Image Name"]) && (
              <div>
                <label className="mb-1 text-xs font-bold" htmlFor="title">
                  Title:
                </label>
                <Input
                  id="title"
                  placeholder="Title"
                  value={file.metadata?.Title || file.metadata?.["Image Name"]}
                  onChange={(e) => {
                    setPostData((prevState) => ({
                      ...prevState,
                      files: prevState.files.map((f) =>
                        f.id === file.id
                          ? {
                              ...f,
                              metadata: {
                                ...f.metadata,
                                ...(file.metadata?.Title
                                  ? { Title: e.target.value }
                                  : {
                                      "Image Name":
                                        file.metadata?.["Image Name"],
                                    }),
                              },
                            }
                          : f,
                      ),
                    }));
                  }}
                />
              </div>
            )}
            {file.metadata?.Description && (
              <div>
                <label className="mb-1 text-xs font-bold" htmlFor="description">
                  Description:
                </label>
                <Textarea
                  id="description"
                  placeholder="Description"
                  value={file.metadata?.Description}
                  onChange={(e) => {
                    setPostData((prevState) => ({
                      ...prevState,
                      files: prevState.files.map((f) =>
                        f.id === file.id
                          ? {
                              ...f,
                              metadata: {
                                ...f.metadata,
                                Description: e.target.value,
                              },
                            }
                          : f,
                      ),
                    }));
                  }}
                />
              </div>
            )}
            {file.metadata?.Keywords && (
              <div>
                <label className="mb-1 text-xs font-bold" htmlFor="keywords">
                  Keywords:
                </label>
                <Textarea
                  id="keywords"
                  placeholder="Keywords"
                  value={file.metadata?.Keywords.join(", ")}
                  onChange={(e) => {
                    const value = e.target.value;
                    const keywords = value.split(",").map((k) => k.trim());
                    setPostData((prevState) => ({
                      ...prevState,
                      files: prevState.files.map((f) =>
                        f.id === file.id
                          ? {
                              ...f,
                              metadata: {
                                ...f.metadata,
                                Keywords: keywords,
                              },
                            }
                          : f,
                      ),
                    }));
                  }}
                />
              </div>
            )}
            {file.metadata?.Category && (
              <div>
                <label className="mb-1 text-xs font-bold" htmlFor="category">
                  Category:
                </label>
                <Select
                  defaultValue={file.metadata?.Category.toString()}
                  onValueChange={(value) => {
                    setPostData((prevState) => ({
                      ...prevState,
                      files: prevState.files.map((f) =>
                        f.id === file.id
                          ? {
                              ...f,
                              metadata: {
                                ...f.metadata,
                                Category: parseInt(value),
                              },
                            }
                          : f,
                      ),
                    }));
                  }}
                >
                  <SelectTrigger className="">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {generators
                      .find((g) => g.id === postData.generatorId)
                      ?.categories?.map((category) => (
                        <SelectItem
                          key={category.id}
                          value={category.id.toString()}
                        >
                          {category.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>
            )}
            {file.metadata?.Categories && (
              <div>
                <label className="mb-1 text-xs font-bold" htmlFor="categories">
                  Categories:
                </label>
                <MultiSelect
                  options={categoriesToOptions()}
                  defaultValue={file.metadata?.Categories.map(
                    (c) => c?.toString() || "",
                  )}
                  onValueChange={(value) => {
                    console.log(value);
                    setPostData((prevState) => ({
                      ...prevState,
                      files: prevState.files.map((f) =>
                        f.id === file.id
                          ? {
                              ...f,
                              metadata: {
                                ...f.metadata,
                                Categories: value.map((v) => parseInt(v)),
                              },
                            }
                          : f,
                      ),
                    }));
                  }}
                  variant="secondary"
                />
              </div>
            )}
            <DialogClose asChild>
              <Button size="lg" className="mt-4">
                <Save size={16} />
                Save
              </Button>
            </DialogClose>
          </DialogContent>
        </Dialog>
        <Button
          size="icon-sm"
          variant="destructive"
          className="rounded-full"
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
