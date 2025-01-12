import React from "react";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-4xl font-bold text-transparent">
          Welcome back, Admin!
        </h1>
        <p className="mt-2 text-gray-400">
          Here&apos;s what&apos;s happening with your platform.
        </p>
      </div>
      <AdminDashboardClient />
    </div>
  );
}
