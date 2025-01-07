"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";
import { PlayCircle } from "lucide-react";

interface Video {
  id: string;
  title: string;
  description: string;
}

interface TutorialsListProps {
  videos: Video[];
}

const TutorialsList = ({ videos }: TutorialsListProps) => {
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4355ff]/20">
            <PlayCircle className="h-6 w-6 text-[#4355ff]" />
          </div>
          <div>
            <h1 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-4xl font-bold tracking-tight text-transparent">
              Tutorials
            </h1>
            <p className="mt-2 text-white/60">
              Learn how to use earn money with our tutorials
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6"
      >
        {videos.map((video, index) => (
          <motion.div
            key={video.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <Link
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              className="group block overflow-hidden rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              <div className="relative aspect-video overflow-hidden rounded-lg">
                <div className="absolute inset-0 bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10 opacity-0 transition-opacity group-hover:opacity-100" />
                <Image
                  src={`https://img.youtube.com/vi/${video.id}/maxresdefault.jpg`}
                  alt={video.title}
                  fill
                  className="object-cover transition-transform group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity group-hover:opacity-100">
                  <PlayCircle className="h-12 w-12 text-white" />
                </div>
              </div>
              <div className="mt-3">
                <h3 className="line-clamp-2 font-semibold text-white group-hover:text-[#4355ff]">
                  {video.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-sm text-white/60">
                  {video.description}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </>
  );
};

export default TutorialsList;
