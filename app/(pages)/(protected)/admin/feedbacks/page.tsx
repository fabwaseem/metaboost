"use client";
import React, { useState, useCallback, useMemo, useEffect } from "react";
import {
  useReactTable,
  getCoreRowModel,
  ColumnDef,
  flexRender,
  PaginationState,
} from "@tanstack/react-table";
import { Feedback, FeedbackStatus, FeedbackType } from "@prisma/client";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { apiCall } from "@/lib/api";
import toast from "react-hot-toast";
import { Trash, Loader2, Eye } from "lucide-react";
import { motion } from "framer-motion";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import FeedbackDetailsModal from "@/components/admin/FeedbackDetailsModal";

type FeedbackWithUser = Feedback & { user: { name: string } };

export default function FeedbacksPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-3xl font-bold tracking-tight text-transparent"
        >
          Feedbacks
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-400"
        >
          Review and manage user feedback and suggestions
        </motion.p>
      </div>
      <FeedbacksTable />
    </div>
  );
}

function FeedbacksTable() {
  const [selectedFeedback, setSelectedFeedback] =
    useState<FeedbackWithUser | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });

  const fetchDataOptions = {
    pageIndex,
    pageSize,
  };

  const { data, isLoading, isError, refetch } =
    useFeedbackData(fetchDataOptions);

  const defaultData = useMemo(() => [], []);

  const pagination = useMemo(
    () => ({
      pageIndex,
      pageSize,
    }),
    [pageIndex, pageSize],
  );

  const handleViewDetails = useCallback((feedback: FeedbackWithUser) => {
    setSelectedFeedback(feedback);
    setIsModalOpen(true);
  }, []);

  const columns = useMemo<ColumnDef<FeedbackWithUser>[]>(
    () => [
      {
        accessorKey: "user.name",
        header: "User Name",
      },
      {
        accessorKey: "title",
        header: "Title",
      },
      {
        accessorKey: "types",
        header: "Types",
        cell: ({ row }) => row.original.types.join(", "),
      },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <StatusSelect
            value={row.original.status}
            onStatusChange={(newStatus) =>
              handleStatusChange(row.original.id, newStatus)
            }
          />
        ),
      },
      {
        accessorKey: "createdAt",
        header: "Created At",
        cell: ({ row }) => new Date(row.original.createdAt).toLocaleString(),
      },
      {
        id: "actions",
        header: "Actions",
        cell: ({ row }) => (
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0 hover:bg-gray-700/50"
              onClick={() => handleViewDetails(row.original)}
            >
              <Eye className="h-4 w-4 text-gray-400" />
            </Button>
            <DeleteFeedbackButton
              feedbackId={row.original.id}
              onDelete={handleDelete}
            />
          </div>
        ),
      },
    ],
    [handleViewDetails],
  );

  const table = useReactTable({
    data: data?.feedbacks ?? defaultData,
    columns,
    pageCount: data?.pageCount ?? -1,
    state: {
      pagination,
    },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
  });

  const handleStatusChange = async (
    feedbackId: string,
    newStatus: FeedbackStatus,
  ) => {
    // Implement the API call to update the status
    // After successful update, refetch the data
    await updateFeedbackStatus(feedbackId, newStatus);
    refetch();
  };

  const handleDelete = async (feedbackId: string) => {
    // Implement the API call to delete the feedback
    // After successful deletion, refetch the data
    await deleteFeedback(feedbackId);
    refetch();
  };

  if (isLoading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-64 items-center justify-center">
        <p className="text-red-500">
          Error loading feedbacks. Please try again.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative rounded-xl border border-white/10 bg-gray-800/50 backdrop-blur-sm">
        <div className="max-h-[calc(100vh-15rem)] overflow-hidden rounded-xl">
          <ScrollArea>
            <table className="w-full divide-y divide-gray-800">
              <thead className="sticky top-0 z-10 bg-gray-900/50">
                {table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id}>
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        scope="col"
                        className="px-6 py-4 text-left text-sm font-semibold text-gray-400"
                        style={{
                          minWidth: header.id === "actions" ? "100px" : "200px",
                        }}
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
              <tbody className="divide-y divide-gray-800 bg-transparent">
                {table.getRowModel().rows.map((row) => (
                  <tr key={row.id} className="hover:bg-gray-800/50">
                    {row.getVisibleCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="whitespace-nowrap px-6 py-4 text-sm text-gray-400"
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
            <ScrollBar orientation="horizontal" className="mt-2" />
          </ScrollArea>
        </div>
      </div>

      <div className="mt-6 flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
        <div className="flex w-full flex-1 justify-between sm:hidden">
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.previousPage()}
            disabled={!table.getCanPreviousPage()}
            className="border-gray-700 bg-gray-800/50 text-gray-300 hover:bg-gray-700 hover:text-white"
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => table.nextPage()}
            disabled={!table.getCanNextPage()}
            className="border-gray-700 bg-gray-800/50 text-gray-300 hover:bg-gray-700 hover:text-white"
          >
            Next
          </Button>
        </div>
        <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
          <div className="flex items-baseline gap-x-2">
            <span className="text-sm text-gray-400">
              Page{" "}
              <span className="font-medium">
                {table.getState().pagination.pageIndex + 1}
              </span>{" "}
              of <span className="font-medium">{table.getPageCount()}</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.previousPage()}
              disabled={!table.getCanPreviousPage()}
              className="border-gray-700 bg-gray-800/50 text-gray-300 hover:bg-gray-700 hover:text-white"
            >
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => table.nextPage()}
              disabled={!table.getCanNextPage()}
              className="border-gray-700 bg-gray-800/50 text-gray-300 hover:bg-gray-700 hover:text-white"
            >
              Next
            </Button>
          </div>
        </div>
      </div>

      <FeedbackDetailsModal
        feedback={selectedFeedback}
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
      />
    </div>
  );
}

function StatusSelect({
  value,
  onStatusChange,
}: {
  value: FeedbackStatus;
  onStatusChange: (status: FeedbackStatus) => void;
}) {
  return (
    <Select value={value} onValueChange={onStatusChange}>
      <SelectTrigger className="w-[180px] border-gray-700 bg-gray-800/50 text-gray-300">
        <SelectValue placeholder="Select status" />
      </SelectTrigger>
      <SelectContent className="border-gray-700 bg-gray-800">
        {Object.values(FeedbackStatus).map((status) => (
          <SelectItem
            key={status}
            value={status}
            className="text-gray-300 hover:bg-gray-700/50"
          >
            {status}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function DeleteFeedbackButton({
  feedbackId,
  onDelete,
}: {
  feedbackId: string;
  onDelete: (id: string) => void;
}) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 p-0 hover:bg-gray-700/50"
        >
          <Trash className="h-4 w-4 text-red-400" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="border border-gray-700 bg-gray-800">
        <AlertDialogHeader>
          <AlertDialogTitle className="text-white">
            Are you sure?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-gray-400">
            This action cannot be undone. This will permanently delete the
            feedback.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel className="bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={() => onDelete(feedbackId)}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function useFeedbackData(options: { pageIndex: number; pageSize: number }) {
  const [data, setData] = useState<{
    feedbacks: FeedbackWithUser[];
    pageCount: number;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const fetchData = useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const response = await fetch(
        `/api/feedbacks?page=${options.pageIndex + 1}&limit=${options.pageSize}`,
      );
      if (!response.ok) {
        throw new Error("Failed to fetch feedbacks");
      }
      const result = await response.json();
      setData(result);
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, [options.pageIndex, options.pageSize]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading, isError, refetch: fetchData };
}

async function updateFeedbackStatus(
  feedbackId: string,
  newStatus: FeedbackStatus,
) {
  // Implement the API call to update the feedback status
  const data = await apiCall("PATCH", `/api/feedbacks/${feedbackId}`, {
    status: newStatus,
  });

  if (data.success) {
    toast.success("Feedback updated successfully");
  }
}

async function deleteFeedback(feedbackId: string) {
  // Implement the API call to delete the feedback
  const data = await apiCall("DELETE", `/api/feedbacks/${feedbackId}`);

  if (data.success) {
    toast.success("Feedback deleted successfully");
  }
}
