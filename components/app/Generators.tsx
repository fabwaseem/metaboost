import React from "react";
import { File } from "../icons";
import { generators } from "@/config/app";
import { cn } from "@/lib/utils";
import { PostData } from "@/types";
import { Input } from "../ui/input";

interface GeneratorProps {
  postData: PostData;
  setPostData: React.Dispatch<React.SetStateAction<PostData>>;
}

const Generators = ({ postData, setPostData }: GeneratorProps) => {
  return (
    <>
      <p className=" text-lg font-medium text-muted-foreground">
        Choose a generator to get started
      </p>
      <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
        {generators.map((generator, index) => (
          <div
            key={index}
            className={cn(
              "flex cursor-pointer flex-col items-center justify-center gap-5 rounded-2xl bg-muted p-5",
              postData.generatorId === generator.id &&
                "bg-gradient-to-r from-blue-500 to-purple-500 text-white",
            )}
            onClick={() =>
              setPostData({ ...postData, generatorId: generator.id })
            }
          >
            <div
              className="relative"
              style={{
                color: generator.color,
              }}
            >
              <File />
              <generator.icon className="absolute -bottom-2 -right-2" />
            </div>
            <p className="font-medium">{generator.title}</p>
          </div>
        ))}
      </div>

      {generators
        .find((generator) => generator.id === postData.generatorId)
        ?.csvRequirements.structure.includes("Keywords") && (
        <div className="mt-5">
          <label
            htmlFor="numKeywords"
            className="text-sm text-muted-foreground"
          >
            Number of keywords: (max 50)
          </label>
          <Input
            type="number"
            id="numKeywords"
            min={1}
            max={50}
            value={postData.numKeywords}
            onChange={(e) =>
              setPostData({
                ...postData,
                numKeywords:
                  parseInt(e.target.value) > 50 ? 50 : parseInt(e.target.value),
              })
            }
            className="mt-1"
          />
        </div>
      )}
    </>
  );
};

export default Generators;
