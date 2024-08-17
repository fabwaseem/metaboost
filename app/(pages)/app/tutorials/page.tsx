import { ScrollArea } from "@/components/ui/scroll-area";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Client, VideoCompact } from "youtubei";

const page = async () => {
  const youtube = new Client();
  const video = await youtube.getVideo("VxTQhzs2Dnw");
  let channelVideos: VideoCompact[] = [];
  if (video) {
    channelVideos = await video.channel.videos.next();
  }
  return (
    <>
      <h1 className="text-5xl font-semibold">Tutorials</h1>
      <p className="mt-2 text-sm text-muted-foreground pb-4">
        Learn how to use earn money with our tutorials
      </p>
      <ScrollArea>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-4 ">
          {channelVideos.map((video) => (
            <Link
              href={`https://www.youtube.com/watch?v=${video.id}`}
              key={video.id}
            >
              <div className="relative aspect-video">
                <Image
                  src={video.thumbnails.best + ""}
                  alt={video.title}
                  fill
                  className="rounded-lg object-cover"
                />
              </div>
              <h3 className="mt-2 font-semibold">{video.title}</h3>
              <p className="text-sm text-muted-foreground">
                {video.description}
              </p>
            </Link>
          ))}
        </div>
      </ScrollArea>
    </>
  );
};

export default page;
