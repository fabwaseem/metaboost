"use client";
import React, { useState, useCallback, useMemo, useEffect } from "react";
import {
  useReactTable,
  getCoreRowModel,
  ColumnDef,
  flexRender,
  PaginationState,
} from "@tanstack/react-table";
import { Task, User } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { apiCall } from "@/lib/api";
import { DownloadCloud, Trash, Loader2 } from "lucide-react";
import { handleDownload } from "@/lib/utils";
import { generators } from "@/config/app";
import { Generator, UsageMetadata } from "@/types";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../ui/alert-dialog";
import toast from "react-hot-toast";
import { OPENAI_API_INPUT_TOKENS_COST_PER_1M } from "@/config/api";

type TaskWithUser = Task & { user: User };

export default function TasksTable({ isAdmin = true }: { isAdmin?: boolean }) {
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [tasksData, setTasksData] = useState<{
    tasks: TaskWithUser[];
    pageCount: number;
  } | null>(null);

  const fetchDataOptions = {
    pageIndex,
    pageSize,
    isAdmin,
  };

  const { isLoading, isError, refetch } = useTaskData(
    fetchDataOptions,
    setTasksData,
  );

  const defaultData = useMemo(() => [], []);

  const pagination = useMemo(
    () => ({
      pageIndex,
      pageSize,
    }),
    [pageIndex, pageSize],
  );

  const handleDelete = useCallback((id: string) => {
    setDeletingId(id);
  }, []);

  const confirmDelete = useCallback(async () => {
    if (!deletingId) return;

    try {
      const response = await fetch(`/api/tasks/${deletingId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("Task deleted successfully");
        // Remove the deleted task from the existing data
        setTasksData((prevData) => {
          if (!prevData) return null;
          return {
            ...prevData,
            tasks: prevData.tasks.filter((task) => task.id !== deletingId),
          };
        });
      } else {
        throw new Error("Failed to delete task");
      }
    } catch (error) {
      toast.error("Failed to delete task. Please try again.");
    } finally {
      setDeletingId(null);
    }
  }, [deletingId]);

  const columns = useMemo<ColumnDef<TaskWithUser>[]>(
    () => [
      ...(isAdmin
        ? [
            {
              accessorKey: "user",
              header: "User",
              cell: ({ row }: { row: any }) => row.original.user.name,
            },
          ]
        : []),

      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <Badge
            variant={
              row.original.status === "COMPLETED"
                ? "success"
                : row.original.status === "FAILED"
                  ? "destructive"
                  : "default"
            }
          >
            {row.original.status}
          </Badge>
        ),
      },
      {
        accessorKey: "progress",
        header: "Processed",
        cell: ({ row }) => `${row.original.progress}`,
      },
      {
        accessorKey: "totalFiles",
        header: "Total Files",
      },
      {
        accessorKey: "generator",
        header: "Generator",
      },
      {
        accessorKey: "creditsUsed",
        header: "Credits",
      },
      {
        accessorKey: "useVision",
        header: "Use Vision",
        cell: ({ row }) => (
          <Badge variant={row.original.useVision ? "success" : "destructive"}>
            {row.original.useVision ? "Yes" : "No"}
          </Badge>
        ),
      },
      {
        accessorKey: "ourKey",
        header: "Our Key",
        cell: ({ row }) => (
          <Badge variant={row.original.ourKey ? "success" : "destructive"}>
            {row.original.ourKey ? "Yes" : "No"}
          </Badge>
        ),
      },
      {
        accessorKey: "aiProvider",
        header: "Used AI",
        cell: ({ row }) => (
          <Badge
            variant={
              row.original.aiProvider === "OPENAI" ? "success" : "destructive"
            }
          >
            {row.original.aiProvider}
          </Badge>
        ),
      },
      {
        accessorKey: "createdAt",
        header: "Created At",
        cell: ({ row }) => new Date(row.original.createdAt).toLocaleString(),
      },
      {
        accessorKey: "status",
        header: "Actions",
        cell: ({ row }) => {
          return (
            <div className="flex items-center gap-2">
              <Button
                size={"icon"}
                disabled={row.original.status !== "COMPLETED"}
                onClick={() => {
                  if (row.original.result) {
                    const metadata = Array.isArray(row.original.result)
                      ? row.original.result.map((file: any) => file.metadata)
                      : [];
                    const generatorTitle = row.original.generator;
                    const generator = generators.find(
                      (g) => g.title === generatorTitle,
                    );

                    handleDownload({
                      metadata,
                      generator: generator as Generator,
                    });
                  }
                }}
              >
                <DownloadCloud size={16} />
              </Button>
              {isAdmin && (
                <Button
                  size={"icon"}
                  variant={"destructive"}
                  onClick={() => handleDelete(row.original.id)}
                >
                  <Trash size={16} />
                </Button>
              )}
            </div>
          );
        },
      },
    ],
    [],
  );

  const table = useReactTable({
    data: tasksData?.tasks ?? defaultData,
    columns,
    pageCount: tasksData?.pageCount ?? -1,
    state: {
      pagination,
    },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
  });

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="flex flex-col items-center gap-4">
          <div className="relative h-12 w-12">
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#4355ff] to-[#ff3d79] opacity-20 blur-lg" />
            <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-white"></div>
          </div>
          <p className="text-sm text-white/60">Loading tasks...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[400px] items-center justify-center rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm">
        <div className="text-center">
          <p className="text-lg font-medium text-white">Error loading tasks</p>
          <p className="mt-2 text-sm text-white/60">Please try again later</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative space-y-4 rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
      <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#4355ff]/10 via-transparent to-[#ff3d79]/10" />

      <div className="relative">
        <div className="scrollbar-none overflow-x-auto">
          <table className="min-w-full divide-y divide-white/10">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="whitespace-nowrap px-6 py-4 text-left text-sm font-medium text-white/60"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody className="divide-y divide-white/10">
              {table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  className="group transition-colors hover:bg-white/5"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="whitespace-nowrap px-6 py-4 text-sm text-white"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
          <Button
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            variant="secondary"
            className="gap-2 border border-white/10 bg-white/5 text-white hover:bg-white/10"
          >
            Previous
          </Button>
          <span className="flex items-center gap-1 text-sm text-white/60">
            <span>Page</span>
            <span className="font-medium text-white">
              {table.getState().pagination.pageIndex + 1}
            </span>
            <span>of</span>
            <span className="font-medium text-white">
              {table.getPageCount()}
            </span>
          </span>
          <Button
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            variant="secondary"
            className="gap-2 border border-white/10 bg-white/5 text-white hover:bg-white/10"
          >
            Next
          </Button>
        </div>
      </div>

      <AlertDialog open={!!deletingId} onOpenChange={() => setDeletingId(null)}>
        <AlertDialogContent className="border border-white/10 bg-white/5 backdrop-blur-sm">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              Are you sure?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-white/60">
              This action cannot be undone. This will permanently delete the
              task.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border border-white/10 bg-white/5 text-white hover:bg-white/10">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-[#ff3d79] text-white hover:bg-[#ff3d79]/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

function useTaskData(
  options: {
    pageIndex: number;
    pageSize: number;
    isAdmin: boolean;
  },
  setTasksData: React.Dispatch<
    React.SetStateAction<{
      tasks: TaskWithUser[];
      pageCount: number;
    } | null>
  >,
) {
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const response = await apiCall(
        "GET",
        `/api/tasks?page=${options.pageIndex + 1}&limit=${options.pageSize}&isAdmin=${options.isAdmin}`,
      );
      if (!response.success) {
        throw new Error("Failed to fetch tasks");
      }
      setTasksData(response);
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, [options.pageIndex, options.pageSize]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { isLoading, isError, refetch: fetchData };
}
