import { generators } from "@/config/app";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/useRedux";
import { PostData } from "@/types";
import React from "react";
import { File } from "../common/icons";
import { Input } from "../ui/input";
import UserDetailsUI from "../UserDetails";
import { motion } from "framer-motion";

interface GeneratorProps {
  postData: PostData;
  setPostData: React.Dispatch<React.SetStateAction<PostData>>;
}

const Generators = ({ postData, setPostData }: GeneratorProps) => {
  const user = useAppSelector((state) => state.user);

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative flex justify-between text-lg font-medium text-white/80"
      >
        <p>Choose a generator to get started</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-5"
      >
        {generators.map((generator, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className={cn(
              "group relative flex cursor-pointer flex-col items-center justify-center gap-5 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:bg-white/10",
              postData.generatorId === generator.id &&
                !generator.comingSoon &&
                "border-[#4355ff] bg-gradient-to-br from-[#4355ff]/20 to-[#ff3d79]/20",
              generator.comingSoon &&
                "pointer-events-none cursor-not-allowed opacity-70",
            )}
            onClick={() =>
              !generator.comingSoon &&
              setPostData({ ...postData, generatorId: generator.id })
            }
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            <div
              className="relative z-10 transition-transform duration-300 group-hover:scale-110"
              style={{
                color: generator.color,
              }}
            >
              <File />
              <generator.icon className="absolute -bottom-2 -right-2" />
            </div>
            <p className="relative z-10 text-lg font-medium text-white">
              {generator.title}
            </p>
            {generator.comingSoon && (
              <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center rounded-xl bg-black/50 backdrop-blur-sm">
                <span className="bg-gradient-to-r from-[#4355ff] to-[#ff3d79] bg-clip-text text-lg font-bold text-transparent">
                  Coming Soon
                </span>
              </div>
            )}
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5"
      >
        {generators
          .find((generator) => generator.id === postData.generatorId)
          ?.csvRequirements.structure.includes("Title") && (
          <div className="relative flex-1 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
            <div className="relative">
              <label
                htmlFor="titleChars"
                className="block text-sm font-medium text-white/60"
              >
                Max Number of Characters in Title
              </label>
              <p className="mt-1 text-xs text-white/40">
                Maximum allowed: 200 characters
              </p>
              <Input
                type="number"
                id="titleChars"
                min={1}
                max={200}
                value={postData.titleChars}
                onChange={(e) =>
                  setPostData({
                    ...postData,
                    titleChars:
                      parseInt(e.target.value) > 200
                        ? 200
                        : parseInt(e.target.value),
                  })
                }
                className="mt-3 border-white/10 bg-white/5 text-white placeholder:text-white/40"
              />
            </div>
          </div>
        )}
        {generators
          .find((generator) => generator.id === postData.generatorId)
          ?.csvRequirements.structure.includes("Keywords") && (
          <div className="relative flex-1 overflow-hidden rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />
            <div className="relative">
              <label
                htmlFor="numKeywords"
                className="block text-sm font-medium text-white/60"
              >
                Max Number of Keywords
              </label>
              <p className="mt-1 text-xs text-white/40">
                Maximum allowed: 50 keywords
              </p>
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
                      parseInt(e.target.value) > 50
                        ? 50
                        : parseInt(e.target.value),
                  })
                }
                className="mt-3 border-white/10 bg-white/5 text-white placeholder:text-white/40"
              />
            </div>
          </div>
        )}
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <UserDetailsUI user={user} />
      </motion.div>
    </>
  );
};

export default Generators;
