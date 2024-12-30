import CreateForm from "@/components/app/CreateForm";
import { ScrollArea } from "@/components/ui/scroll-area";
import React from "react";

const page = () => {
  return (
    <>
      <div className="mb-8">
        <h1 className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-4xl font-bold tracking-tight text-transparent">
          Generate CSV
        </h1>
        <p className="mt-2 text-gray-400">
          Create and customize your CSV files with our powerful generator
        </p>
      </div>

      <CreateForm />
    </>
  );
};

export default page;
