import Sidebar from "@/components/app/Sidebar";
import Feedback from "@/components/Feedback";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen bg-[#0A0A0A]">
      <Sidebar />
      <div className="flex h-screen flex-1 flex-col overflow-hidden bg-[#0A0A0A]">
        <ScrollArea className="flex-1">
          <div className="p-5 lg:p-10">
            <div className="rounded-xl bg-[#111111] p-6 shadow-lg">
              {children}
            </div>
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>
      <Feedback />
    </div>
  );
};

export default layout;
