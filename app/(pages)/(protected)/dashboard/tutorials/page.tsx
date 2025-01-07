import React from "react";
import { Client } from "youtubei";
import TutorialsList from "@/components/app/TutorialsList";

const page = async () => {
  const youtube = new Client();
  const channel = await youtube.findOne("naeem anjum", {
    type: "channel",
  });
  await channel?.videos.next();

  const videos =
    channel?.videos.items.map((video) => ({
      id: video.id,
      title: video.title,
      description: video.description || "",
    })) || [];

  return <TutorialsList videos={videos} />;
};

export default page;
