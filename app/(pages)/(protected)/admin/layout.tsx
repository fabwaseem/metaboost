"use client";

import Sidebar from "@/components/admin/Sidebar";
import React, { useState } from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-gray-900">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-gray-800/50 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-64 transform bg-gray-800 transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar onClose={() => setSidebarOpen(false)} />
      </div>

      {/* Main Content */}
      <main className="relative flex-1 overflow-x-hidden">
        {/* Mobile Header */}
        <div className="sticky top-0 z-30 lg:hidden">
          <div className="flex items-center justify-between bg-gray-800/95 px-4 py-2 backdrop-blur supports-[backdrop-filter]:bg-gray-800/80">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="mx-auto w-full max-w-[calc(100vw-2rem)] px-4 py-8 lg:max-w-[calc(100vw-18rem)]">
          <div className="rounded-lg border border-gray-700/50 bg-gray-800/50 shadow-lg backdrop-blur-sm">
            <div className="p-6">{children}</div>
          </div>
        </div>
      </main>
    </div>
  );
}
