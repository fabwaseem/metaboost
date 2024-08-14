import React from "react";
import { columns } from "./columns";
import { DataTable } from "@/components/datatable/DataTable";
import prisma from "@/lib/prisma";


const page = async () => {
  const feedbacks = await prisma.feedback.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: 10,
  });
  return (
    <>
      <h1 className="text-5xl font-semibold">Feedbacks</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Your feedback is important to us! Here are some of the most recent
      </p>
      <div className="mt-8">
        <DataTable columns={columns} data={feedbacks} />
      </div>
    </>
  );
};

export default page;
