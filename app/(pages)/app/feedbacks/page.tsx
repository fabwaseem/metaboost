import React from "react";
import { columns } from "./columns";
import { DataTable } from "@/components/datatable/DataTable";
import prisma from "@/lib/prisma";

export interface SearchParams {
  page?: number;
  limit?: number;
}

const page = async ({ limit, page }: SearchParams) => {
  const newLimit = limit || 10;
  const feedbacks = await prisma.feedback.findMany({
    orderBy: {
      createdAt: "desc",
    },
    take: newLimit,
    skip: page ? (page - 1) * newLimit : 0,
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
