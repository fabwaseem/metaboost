import CreateForm from "@/components/app/CreateForm";
import { ScrollArea } from "@/components/ui/scroll-area";
import React from "react";

const page = () => {
  return (
    <>
      <h1 className="text-5xl font-semibold">Generate CSV</h1>
      <p className="mt-2 pb-4 text-sm text-muted-foreground">
        Generate CSV files with metadata
      </p>
      <ScrollArea>
        <CreateForm />
      </ScrollArea>
    </>
  );
};

export default page;
