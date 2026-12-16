"use client";

import { useMemo, useState } from "react";
import { Plus, ShieldCheck, Users } from "lucide-react";

import { useAdminUsers } from "../hooks/admin-users.queries";

import type { AdminUser } from "../types/admin-users.types";

import AdminUsersTable from "./AdminUsersTable";
import CreateStaffForm from "./CreateStaffForm";
import StaffPermissionsDialog from "./StaffPermissionsDialog";

/**
 * Renders the administrative user and staff permission management page.
 */
export default function AdminUsersManager() {
  const usersQuery = useAdminUsers();

  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<AdminUser | null>(null);
  const [notice, setNotice] = useState("");

  const users = usersQuery.data?.items ?? [];

  const statistics = useMemo(
    () => ({
      total: users.length,
      staff: users.filter((user) => user.role === "STAFF").length,
      active: users.filter((user) => user.status === "ACTIVE").length,
    }),
    [users],
  );

  return (
    <div dir="rtl" className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            کاربران و دسترسی‌ها
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            مدیریت حساب‌ها، نقش کاربران و مجوزهای کارکنان
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateOpen((current) => !current)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white hover:bg-[#1b5548]"
        >
          <Plus size={17} />
          کارمند جدید
        </button>
      </header>

      {notice && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-[#dce8d6] bg-[#edf4e9] px-4 py-3 text-sm text-[#315b3d]"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="بستن پیام"
          >
            ×
          </button>
        </div>
      )}

      {isCreateOpen && (
        <CreateStaffForm onClose={() => setIsCreateOpen(false)} />
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "کل کاربران", value: statistics.total, icon: Users },
          { label: "کارکنان", value: statistics.staff, icon: ShieldCheck },
          { label: "حساب‌های فعال", value: statistics.active, icon: Users },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-2xl border border-[#eae9e3] bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{item.label}</p>
                <Icon size={19} className="text-[#78936e]" />
              </div>

              <p className="mt-3 text-2xl font-bold text-[#123f35]">
                {item.value.toLocaleString("fa-IR")}
              </p>
            </div>
          );
        })}
      </div>

      {usersQuery.isLoading ? (
        <div className="rounded-2xl border border-[#eae9e3] bg-white py-16 text-center text-sm text-gray-500">
          در حال دریافت کاربران...
        </div>
      ) : usersQuery.isError ? (
        <div className="rounded-2xl border border-[#eae9e3] bg-white py-12 text-center">
          <p className="text-sm text-red-600">
            {usersQuery.error instanceof Error
              ? usersQuery.error.message
              : "دریافت فهرست کاربران با خطا مواجه شد."}
          </p>

          <button
            type="button"
            onClick={() => void usersQuery.refetch()}
            className="mt-3 text-sm font-semibold text-[#123f35] underline"
          >
            تلاش مجدد
          </button>
        </div>
      ) : (
        <AdminUsersTable
          users={users}
          onEditPermissions={setSelectedStaff}
          onNotice={setNotice}
        />
      )}

      {selectedStaff && (
        <StaffPermissionsDialog
          user={selectedStaff}
          onClose={() => setSelectedStaff(null)}
        />
      )}
    </div>
  );
}
