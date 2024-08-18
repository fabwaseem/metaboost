import Sidebar from "@/components/app/Sidebar";
import Feedback from "@/components/Feedback";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex h-screen gap-10 lg:p-10">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-y-auto border bg-white p-5 lg:rounded-[40px] lg:p-10">
        {children}
      </div>
      <Feedback />
    </div>
  );
};

export default layout;
