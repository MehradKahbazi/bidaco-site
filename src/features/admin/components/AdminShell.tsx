"use client";

import { useState } from "react";

import type { UserRole } from "@/features/account/types/auth-api.types";
import { AdminPermissionsProvider } from "@/features/admin/contexts/AdminPermissionsContext";

import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";

type AdminShellProps = {
  children: React.ReactNode;
  role: UserRole;
  permissions: string[];
};

/**
 * Renders the shared administrative application shell.
 *
 * @param props - Shell content and authorization context.
 * @returns Administrative layout.
 */
export default function AdminShell({
  children,
  role,
  permissions,
}: AdminShellProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <AdminPermissionsProvider role={role} permissions={permissions}>
      <div dir="rtl" className="min-h-screen bg-[#f7f8f5] text-[#303b32]">
        <div
          onClick={() => setIsSidebarOpen(false)}
          className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 lg:hidden ${
            isSidebarOpen
              ? "visible opacity-100"
              : "invisible pointer-events-none opacity-0"
          }`}
          aria-hidden="true"
        />

        <AdminSidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          role={role}
          permissions={permissions}
        />

        <div className="min-h-screen min-w-0 lg:mr-64">
          <AdminHeader onMenuClick={() => setIsSidebarOpen(true)} />

          <main className="min-w-0 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </AdminPermissionsProvider>
  );
}
