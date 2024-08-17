import Sidebar from "@/components/app/Sidebar";
import Feedback from "@/components/Feedback";
import Loader from "@/components/Loader";
import Providers from "@/components/Providers";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <Providers>
      <Loader>
        <div className="flex h-screen gap-10 lg:p-10">
          <Sidebar />
          <div className="flex flex-1 flex-col overflow-y-auto border bg-white p-5 lg:rounded-[40px] lg:p-10">
            {children}
          </div>
          <Feedback />
        </div>
      </Loader>
    </Providers>
  );
};

export default layout;
