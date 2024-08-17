"use client";
import { useAppSelector } from "@/store/useRedux";
import React from "react";

const Loader = ({ children }: { children: React.ReactNode }) => {
  const user = useAppSelector((state) => state.user);

  if (user.status !== "succeeded") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-500">
        <div className="text-center">
          <div className="mb-4 inline-block h-12 w-12 animate-spin rounded-full border-t-4 border-white"></div>
          <h2 className="mb-2 text-2xl font-semibold text-white">Loading</h2>
          <p className="text-white text-opacity-80">Please wait...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};

export default Loader;
