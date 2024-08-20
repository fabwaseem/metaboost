import TasksTable from "@/components/admin/TasksTable";
import React from "react";

const page = () => {
  return (
    <>
      <h1 className="text-5xl font-semibold">Recent Tasks</h1>
      <p className="mb-5 mt-2 text-muted-foreground">All your recent tasks</p>
      <TasksTable isAdmin={false} />
    </>
  );
};

export default page;
