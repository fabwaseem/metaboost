"use client";

import React, { useCallback, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  ColumnDef,
  flexRender,
  PaginationState,
} from "@tanstack/react-table";
import { User, Role, Transaction } from "@prisma/client";
import { CreditCard, Edit2, Loader2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import toast from "react-hot-toast";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../ui/form";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { apiCall } from "@/lib/api";
import { useDebounce } from "use-debounce";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";

type UserWithCredits = User & { credits: { balance: number } | null };

const RoleBadge: React.FC<{ role: Role }> = ({ role }) => {
  const colorMap: Record<Role, string> = {
    USER: "bg-blue-500/20 text-blue-400",
    ADMIN: "bg-green-500/20 text-green-400",
    SUPERADMIN: "bg-purple-500/20 text-purple-400",
  };

  return (
    <span
      className={`rounded-full px-2 py-1 text-xs font-medium ${colorMap[role]}`}
    >
      {role}
    </span>
  );
};

const transactionSchema = z.object({
  amount: z.number().positive(),
  currency: z.enum(["PKR", "USD"]),
  creditAmount: z.number().int().positive(),
  paymentMethod: z.string().min(1),
});

interface UseUserDataOptions {
  pageIndex: number;
  pageSize: number;
  searchTerm: string;
  role: Role | null;
  sortBy: string;
  sortOrder: "asc" | "desc";
}

interface UseUserDataResult {
  data: {
    users: UserWithCredits[];
    pageCount: number;
  } | null;
  isLoading: boolean;
  isError: boolean;
  refetch: () => Promise<void>;
}

function useUserData({
  pageIndex,
  pageSize,
  searchTerm,
  role,
  sortBy,
  sortOrder,
}: UseUserDataOptions): UseUserDataResult {
  const [data, setData] = useState<{
    users: UserWithCredits[];
    pageCount: number;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);

  const fetchData = React.useCallback(async () => {
    setIsLoading(true);
    setIsError(false);
    try {
      const response = await fetch(
        `/api/users?page=${pageIndex + 1}&limit=${pageSize}&search=${encodeURIComponent(searchTerm)}&role=${role || ""}&sortBy=${sortBy}&sortOrder=${sortOrder}`,
      );
      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }
      const result = await response.json();
      setData(result);
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  }, [pageIndex, pageSize, searchTerm, role, sortBy, sortOrder]);

  React.useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, isLoading, isError, refetch: fetchData };
}

export default function UserTable() {
  const [{ pageIndex, pageSize }, setPagination] = useState<PaginationState>({
    pageIndex: 0,
    pageSize: 10,
  });
  const [editingUser, setEditingUser] = useState<UserWithCredits | null>(null);
  const [deletingUserId, setDeletingUserId] = useState<string | null>(null);
  const [editingCredits, setEditingCredits] = useState<{
    userId: string;
    balance: number;
  } | null>(null);
  const [newTransaction, setNewTransaction] = useState<
    Partial<Transaction & { creditAmount: number }>
  >({});
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearchTerm] = useDebounce(searchTerm, 600);
  const [editingRole, setEditingRole] = useState<{
    userId: string;
    role: Role;
  } | null>(null);
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [sortConfig, setSortConfig] = useState({
    sortBy: "createdAt",
    sortOrder: "desc" as "asc" | "desc",
  });

  const handleSearch = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  }, []);

  const handleRoleFilter = useCallback((role: Role | null) => {
    setSelectedRole(role);
  }, []);

  const handleSort = useCallback((field: string) => {
    setSortConfig((prev) => ({
      sortBy: field,
      sortOrder:
        prev.sortBy === field && prev.sortOrder === "desc" ? "asc" : "desc",
    }));
  }, []);

  const fetchDataOptions = {
    pageIndex,
    pageSize,
    searchTerm: debouncedSearchTerm,
    role: selectedRole,
    sortBy: sortConfig.sortBy,
    sortOrder: sortConfig.sortOrder,
  };

  const { data, isLoading, isError, refetch } = useUserData(fetchDataOptions);

  const defaultData = React.useMemo(() => [], []);

  const pagination = React.useMemo(
    () => ({
      pageIndex,
      pageSize,
    }),
    [pageIndex, pageSize],
  );

  const handleEdit = useCallback((user: UserWithCredits) => {
    setEditingUser(user);
  }, []);

  const handleDelete = useCallback((id: string) => {
    setDeletingUserId(id);
  }, []);

  const confirmDelete = useCallback(async () => {
    if (!deletingUserId) return;

    try {
      const response = await fetch(`/api/users/${deletingUserId}`, {
        method: "DELETE",
      });

      if (response.ok) {
        toast.success("User deleted successfully");
        refetch();
      } else {
        throw new Error("Failed to delete user");
      }
    } catch (error) {
      toast.error("Failed to delete user. Please try again.");
    } finally {
      setDeletingUserId(null);
    }
  }, [deletingUserId, toast, refetch]);

  const confirmEdit = useCallback(
    async (updatedUser: UserWithCredits) => {
      try {
        const response = await fetch(`/api/users/${updatedUser.id}`, {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedUser),
        });

        if (response.ok) {
          toast.success("User updated successfully");
          refetch();
        } else {
          throw new Error("Failed to update user");
        }
      } catch (error) {
        toast.error("Failed to update user. Please try again.");
      } finally {
        setEditingUser(null);
      }
    },
    [toast, refetch],
  );

  const handleEditCredits = useCallback((user: UserWithCredits) => {
    setEditingCredits({ userId: user.id, balance: user.credits?.balance || 0 });
  }, []);

  const handleTransaction = useCallback((userId: string) => {
    setNewTransaction({ userId });
  }, []);

  const confirmEditCredits = useCallback(async () => {
    if (!editingCredits) return;

    try {
      const response = await fetch(
        `/api/users/${editingCredits.userId}/credits`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ balance: editingCredits.balance }),
        },
      );

      if (response.ok) {
        toast.success("Credits updated successfully");
        refetch();
      } else {
        throw new Error("Failed to update credits");
      }
    } catch (error) {
      toast.error("Failed to update credits. Please try again.");
    } finally {
      setEditingCredits(null);
    }
  }, [editingCredits, toast, refetch]);

  const form = useForm<z.infer<typeof transactionSchema>>({
    resolver: zodResolver(transactionSchema),
    defaultValues: {
      amount: 0,
      currency: "PKR",
      creditAmount: 0,
      paymentMethod: "",
    },
  });

  const handleCreateTransaction = useCallback(
    async (values: z.infer<typeof transactionSchema>) => {
      try {
        const response = await fetch("/api/transactions", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ ...values, userId: newTransaction.userId }),
        });

        if (response.ok) {
          toast.success("Transaction created successfully");
          refetch();
          setNewTransaction({});
          form.reset();
        } else {
          throw new Error("Failed to create transaction");
        }
      } catch (error) {
        toast.error("Failed to create transaction. Please try again.");
      }
    },
    [newTransaction.userId, toast, refetch, form],
  );

  const handleRoleUpdate = useCallback(
    async (userId: string, newRole: Role) => {
      try {
        const response = await apiCall("PATCH", `/api/users/${userId}/role`, {
          role: newRole,
        });

        if (response.success) {
          toast.success("User role updated successfully");
          refetch();
        }
      } catch (error) {
        toast.error("Failed to update user role. Please try again.");
      } finally {
        setEditingRole(null);
      }
    },
    [refetch],
  );

  const columns: ColumnDef<UserWithCredits>[] = [
    {
      accessorKey: "name",
      header: "Name",
      cell: ({ row }) => (
        <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2">
          <div className="font-medium text-white">
            {row.getValue("name") || "Anonymous"}
          </div>
          <div className="text-sm text-gray-400 sm:hidden">
            {row.getValue("email")}
          </div>
        </div>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => (
        <div className="hidden text-gray-400 sm:block">
          {row.getValue("email")}
        </div>
      ),
    },
    {
      accessorKey: "role",
      header: "Role",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <RoleBadge role={row.original.role} />
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              setEditingRole({
                userId: row.original.id,
                role: row.original.role,
              })
            }
            className="hidden h-8 w-8 p-0 hover:bg-gray-700/50 sm:flex"
          >
            <Edit2 className="h-4 w-4 text-gray-400" />
          </Button>
        </div>
      ),
    },
    {
      accessorKey: "credits.balance",
      header: "Credits",
      cell: ({ row }) => (
        <div className="flex items-center gap-2">
          <span className="font-medium text-white">
            {row.original.credits?.balance || 0}
          </span>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleEditCredits(row.original)}
              className="h-8 w-8 p-0 hover:bg-gray-700/50"
            >
              <CreditCard className="h-4 w-4 text-gray-400" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleTransaction(row.original.id)}
              className="hidden h-8 w-8 p-0 hover:bg-gray-700/50 sm:flex"
            >
              <CreditCard className="h-4 w-4 text-gray-400" />
            </Button>
          </div>
        </div>
      ),
    },
    {
      id: "actions",
      header: "",
      cell: ({ row }) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleEdit(row.original)}
            className="h-8 w-8 p-0 hover:bg-gray-700/50"
          >
            <Edit2 className="h-4 w-4 text-gray-400" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => handleDelete(row.original.id)}
            className="h-8 w-8 p-0 hover:bg-gray-700/50"
          >
            <Trash2 className="h-4 w-4 text-red-400" />
          </Button>
        </div>
      ),
    },
  ];

  const table = useReactTable({
    data: data?.users ?? defaultData,
    columns,
    pageCount: data?.pageCount ?? -1,
    state: {
      pagination,
    },
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
  });

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-white/10 bg-gray-800/50 p-4 backdrop-blur-sm">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <Input
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={handleSearch}
                className="w-full border-gray-700 bg-gray-900/50 pl-10 text-white placeholder:text-gray-400"
              />
              <svg
                className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">Role:</span>
                <Select
                  value={selectedRole || "ALL"}
                  onValueChange={(value) =>
                    handleRoleFilter(value === "ALL" ? null : (value as Role))
                  }
                >
                  <SelectTrigger className="w-[140px] border-gray-700 bg-gray-900/50 text-gray-300">
                    <SelectValue placeholder="All Roles" />
                  </SelectTrigger>
                  <SelectContent className="border-gray-700 bg-gray-800">
                    <SelectItem
                      value="ALL"
                      className="text-gray-300 hover:bg-gray-700/50"
                    >
                      All Roles
                    </SelectItem>
                    {Object.values(Role).map((role) => (
                      <SelectItem
                        key={role}
                        value={role}
                        className="text-gray-300 hover:bg-gray-700/50"
                      >
                        {role}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="h-6 w-px bg-gray-700" />
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">Sort by:</span>
                <Select
                  value={sortConfig.sortBy}
                  onValueChange={(value) => {
                    handleSort(value);
                  }}
                >
                  <SelectTrigger className="w-[140px] border-gray-700 bg-gray-900/50 text-gray-300">
                    <SelectValue>
                      {sortConfig.sortBy.charAt(0).toUpperCase() +
                        sortConfig.sortBy.slice(1)}{" "}
                      {sortConfig.sortOrder === "asc" ? "↑" : "↓"}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent className="border-gray-700 bg-gray-800">
                    <SelectItem
                      value="name"
                      className="text-gray-300 hover:bg-gray-700/50"
                    >
                      Name{" "}
                      {sortConfig.sortBy === "name" &&
                        (sortConfig.sortOrder === "asc" ? "↑" : "↓")}
                    </SelectItem>
                    <SelectItem
                      value="email"
                      className="text-gray-300 hover:bg-gray-700/50"
                    >
                      Email{" "}
                      {sortConfig.sortBy === "email" &&
                        (sortConfig.sortOrder === "asc" ? "↑" : "↓")}
                    </SelectItem>
                    <SelectItem
                      value="createdAt"
                      className="text-gray-300 hover:bg-gray-700/50"
                    >
                      Created At{" "}
                      {sortConfig.sortBy === "createdAt" &&
                        (sortConfig.sortOrder === "asc" ? "↑" : "↓")}
                    </SelectItem>

                    <SelectItem
                      value="credits"
                      className="text-gray-300 hover:bg-gray-700/50"
                    >
                      Credits{" "}
                      {sortConfig.sortBy === "credits" &&
                        (sortConfig.sortOrder === "asc" ? "↑" : "↓")}
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {searchTerm && (
              <div className="flex items-center gap-1 rounded-full bg-gray-700/50 px-3 py-1 text-sm text-gray-300">
                <span>Search: {searchTerm}</span>
                <button
                  onClick={() => setSearchTerm("")}
                  className="ml-1 rounded-full p-1 hover:bg-gray-600/50"
                >
                  ×
                </button>
              </div>
            )}
            {selectedRole && (
              <div className="flex items-center gap-1 rounded-full bg-gray-700/50 px-3 py-1 text-sm text-gray-300">
                <span>Role: {selectedRole}</span>
                <button
                  onClick={() => handleRoleFilter(null)}
                  className="ml-1 rounded-full p-1 hover:bg-gray-600/50"
                >
                  ×
                </button>
              </div>
            )}
            {(searchTerm || selectedRole) && (
              <button
                onClick={() => {
                  setSearchTerm("");
                  handleRoleFilter(null);
                }}
                className="text-sm text-gray-400 hover:text-white"
              >
                Clear all filters
              </button>
            )}
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="flex min-h-[400px] items-center justify-center rounded-xl border border-white/10 bg-gray-800/50 backdrop-blur-sm">
          <div className="flex flex-col items-center gap-4">
            <div className="relative h-12 w-12">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#4355ff] to-[#ff3d79] opacity-20 blur-lg" />
              <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-white"></div>
            </div>
            <p className="text-sm text-white/60">Loading users...</p>
          </div>
        </div>
      ) : isError ? (
        <div className="flex min-h-[400px] items-center justify-center rounded-xl border border-white/10 bg-gray-800/50 backdrop-blur-sm">
          <div className="text-center">
            <p className="text-lg font-medium text-white">
              Error loading users
            </p>
            <p className="mt-2 text-sm text-white/60">Please try again later</p>
          </div>
        </div>
      ) : (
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
                            minWidth:
                              header.id === "actions" ? "100px" : "200px",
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
      )}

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

      <AlertDialog
        open={!!deletingUserId}
        onOpenChange={() => setDeletingUserId(null)}
      >
        <AlertDialogContent className="border border-gray-700 bg-gray-800">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-white">
              Are you sure?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-gray-400">
              This action cannot be undone. This will permanently delete the
              user account.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-red-600 text-white hover:bg-red-700"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Dialog open={!!editingUser} onOpenChange={() => setEditingUser(null)}>
        <DialogContent className="border border-gray-700 bg-gray-800">
          <DialogHeader>
            <DialogTitle className="text-white">Edit User</DialogTitle>
          </DialogHeader>
          {editingUser && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                confirmEdit(editingUser);
              }}
            >
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right text-gray-400">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={editingUser.name || ""}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, name: e.target.value })
                    }
                    className="col-span-3 border-gray-600 bg-gray-700/50 text-white"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="email" className="text-right text-gray-400">
                    Email
                  </Label>
                  <Input
                    id="email"
                    value={editingUser.email || ""}
                    onChange={(e) =>
                      setEditingUser({ ...editingUser, email: e.target.value })
                    }
                    className="col-span-3 border-gray-600 bg-gray-700/50 text-white"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="openai" className="text-right text-gray-400">
                    OpenAI Key
                  </Label>
                  <Input
                    id="openai"
                    value={editingUser.openAiApiKey || ""}
                    onChange={(e) =>
                      setEditingUser({
                        ...editingUser,
                        openAiApiKey: e.target.value,
                      })
                    }
                    className="col-span-3 border-gray-600 bg-gray-700/50 text-white"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="gemini" className="text-right text-gray-400">
                    Gemini Key
                  </Label>
                  <Input
                    id="gemini"
                    value={editingUser.geminiApiKey || ""}
                    onChange={(e) =>
                      setEditingUser({
                        ...editingUser,
                        geminiApiKey: e.target.value,
                      })
                    }
                    className="col-span-3 border-gray-600 bg-gray-700/50 text-white"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="submit"
                  className="bg-[#4355ff] text-white hover:bg-[#4355ff]/90"
                >
                  Save changes
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!editingCredits}
        onOpenChange={() => setEditingCredits(null)}
      >
        <DialogContent className="border border-gray-700 bg-gray-800">
          <DialogHeader>
            <DialogTitle className="text-white">Edit User Credits</DialogTitle>
          </DialogHeader>
          {editingCredits && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                confirmEditCredits();
              }}
            >
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="credits" className="text-right text-gray-400">
                    Credits
                  </Label>
                  <Input
                    id="credits"
                    type="number"
                    value={editingCredits.balance}
                    onChange={(e) =>
                      setEditingCredits({
                        ...editingCredits,
                        balance: parseInt(e.target.value),
                      })
                    }
                    className="col-span-3 border-gray-600 bg-gray-700/50 text-white"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="submit"
                  className="bg-[#4355ff] text-white hover:bg-[#4355ff]/90"
                >
                  Save changes
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={!!newTransaction.userId}
        onOpenChange={() => {
          setNewTransaction({});
          form.reset();
        }}
      >
        <DialogContent className="border border-gray-700 bg-gray-800">
          <DialogHeader>
            <DialogTitle className="text-white">Create Transaction</DialogTitle>
          </DialogHeader>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleCreateTransaction)}
              className="space-y-8"
            >
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-400">Amount</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseFloat(e.target.value))
                        }
                        className="border-gray-600 bg-gray-700/50 text-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="currency"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-400">Currency</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger className="border-gray-600 bg-gray-700/50 text-white">
                          <SelectValue placeholder="Select currency" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="border-gray-700 bg-gray-800">
                        <SelectItem value="PKR">PKR</SelectItem>
                        <SelectItem value="USD">USD</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="creditAmount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-400">
                      Credit Amount
                    </FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        onChange={(e) =>
                          field.onChange(parseInt(e.target.value))
                        }
                        className="border-gray-600 bg-gray-700/50 text-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="paymentMethod"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-gray-400">
                      Payment Method
                    </FormLabel>
                    <FormControl>
                      <Input
                        {...field}
                        className="border-gray-600 bg-gray-700/50 text-white"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button
                type="submit"
                className="bg-[#4355ff] text-white hover:bg-[#4355ff]/90"
              >
                Create Transaction
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>

      <Dialog open={!!editingRole} onOpenChange={() => setEditingRole(null)}>
        <DialogContent className="border border-gray-700 bg-gray-800">
          <DialogHeader>
            <DialogTitle className="text-white">Edit User Role</DialogTitle>
          </DialogHeader>
          {editingRole && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleRoleUpdate(editingRole.userId, editingRole.role);
              }}
            >
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="role" className="text-right text-gray-400">
                    Role
                  </Label>
                  <Select
                    value={editingRole.role}
                    onValueChange={(value: Role) =>
                      setEditingRole({ ...editingRole, role: value })
                    }
                  >
                    <SelectTrigger className="col-span-3 border-gray-600 bg-gray-700/50 text-white">
                      <SelectValue placeholder="Select a role" />
                    </SelectTrigger>
                    <SelectContent className="border-gray-700 bg-gray-800">
                      <SelectItem value="USER">User</SelectItem>
                      <SelectItem value="ADMIN">Admin</SelectItem>
                      <SelectItem value="SUPERADMIN">Super Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="submit"
                  className="bg-[#4355ff] text-white hover:bg-[#4355ff]/90"
                >
                  Save changes
                </Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
