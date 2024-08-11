import React from "react";
import { File } from "../icons";
import { generators } from "@/config/app";
import { cn } from "@/lib/utils";
import { PostData } from "@/types";

interface GeneratorProps {
  postData: PostData;
  setPostData: React.Dispatch<React.SetStateAction<PostData>>;
}

const Generators = ({ postData, setPostData }: GeneratorProps) => {
  return (
    <>
      <p className="mt-2 text-sm text-muted-foreground">
        Choose a generator to get started
      </p>
      <div className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5">
        {generators.map((generator, index) => (
          <div
            key={index}
            className={cn(
              "flex cursor-pointer flex-col items-center justify-center gap-5 rounded-2xl bg-muted p-5",
              postData.generatorId === generator.id &&
                "bg-gradient-to-r from-black to-[#070A54] text-white",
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
    </>
  );
};

export default Generators;
