import Sidebar from "@/components/app/Sidebar";
import React from "react";

const layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="grid  lg:grid-cols-[max-content,1fr] h-screen lg:p-10  gap-10">
      <Sidebar />
      <div className="bg-white lg:rounded-[40px] border p-5 lg:p-10 flex flex-col">
        {children}
      </div>
    </div>
  );
};

export default layout;
