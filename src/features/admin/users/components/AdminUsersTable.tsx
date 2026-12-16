"use client";

import { useState } from "react";

import {
  useUpdateAdminUserRole,
  useUpdateAdminUserStatus,
} from "../hooks/admin-users.mutations";

import type { AdminUser, AdminUserRole } from "../types/admin-users.types";

import {
  formatAdminDate,
  getUserName,
  roleLabels,
} from "../utils/admin-users.utils";

type AdminUsersTableProps = {
  users: AdminUser[];
  onEditPermissions: (user: AdminUser) => void;
  onNotice: (message: string) => void;
};

/**
 * Displays users and provides role and account status actions.
 */
export default function AdminUsersTable({
  users,
  onEditPermissions,
  onNotice,
}: AdminUsersTableProps) {
  const updateRoleMutation = useUpdateAdminUserRole();
  const updateStatusMutation = useUpdateAdminUserStatus();
  const [errorMessage, setErrorMessage] = useState("");

  const isPending =
    updateRoleMutation.isPending || updateStatusMutation.isPending;

  async function handleRoleChange(user: AdminUser, role: AdminUserRole) {
    if (user.role === role) {
      return;
    }

    setErrorMessage("");

    try {
      await updateRoleMutation.mutateAsync({
        userId: user.id,
        role,
      });

      onNotice("نقش کاربر با موفقیت تغییر کرد.");
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "تغییر نقش کاربر انجام نشد.",
      );
    }
  }

  async function handleStatusToggle(user: AdminUser) {
    setErrorMessage("");

    try {
      await updateStatusMutation.mutateAsync({
        userId: user.id,
        payload: {
          status: user.status === "ACTIVE" ? "BLOCKED" : "ACTIVE",
        },
      });

      onNotice(
        user.status === "ACTIVE"
          ? "حساب کاربر مسدود شد."
          : "حساب کاربر فعال شد.",
      );
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : "تغییر وضعیت حساب انجام نشد.",
      );
    }
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
      <div className="border-b border-[#eae9e3] px-4 py-4 sm:px-5">
        <h2 className="font-bold text-[#123f35]">فهرست کاربران</h2>
        <p className="mt-1 text-xs text-gray-400">
          تغییر نقش و وضعیت حساب از این بخش انجام می‌شود.
        </p>
      </div>

      {errorMessage && (
        <p role="alert" className="px-4 pt-4 text-sm text-red-600">
          {errorMessage}
        </p>
      )}

      {users.length === 0 ? (
        <div className="py-16 text-center text-sm text-gray-500">
          کاربری برای نمایش وجود ندارد.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-right text-sm">
            <thead className="bg-[#f8f9f6] text-xs text-gray-500">
              <tr>
                <th className="px-4 py-4 font-semibold">کاربر</th>
                <th className="px-4 py-4 font-semibold">اطلاعات تماس</th>
                <th className="px-4 py-4 font-semibold">نقش</th>
                <th className="px-4 py-4 font-semibold">وضعیت</th>
                <th className="px-4 py-4 font-semibold">تاریخ عضویت</th>
                <th className="px-4 py-4 font-semibold">عملیات</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f0f0eb]">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-[#fcfcfa]">
                  <td className="px-4 py-4">
                    <p className="font-semibold text-gray-800">
                      {getUserName(user)}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      شناسه: {user.id.toLocaleString("fa-IR")}
                    </p>
                  </td>

                  <td className="px-4 py-4 text-xs text-gray-500">
                    <p dir="ltr" className="text-right">
                      {user.mobile || "—"}
                    </p>
                    <p dir="ltr" className="mt-1 text-right">
                      {user.email || "—"}
                    </p>
                  </td>

                  <td className="px-4 py-4">
                    <select
                      value={user.role}
                      disabled={isPending}
                      onChange={(event) =>
                        void handleRoleChange(
                          user,
                          event.target.value as AdminUserRole,
                        )
                      }
                      className="min-h-9 rounded-lg border border-[#eae9e3] bg-white px-2 text-xs outline-none focus:border-[#78936e] disabled:opacity-50"
                    >
                      {Object.entries(roleLabels).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        user.status === "ACTIVE"
                          ? "bg-[#edf4e9] text-[#315b3d]"
                          : "bg-red-50 text-red-600"
                      }`}
                    >
                      {user.status === "ACTIVE" ? "فعال" : "مسدود"}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-xs text-gray-500">
                    {formatAdminDate(user.createdAt)}
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2">
                      {user.role === "STAFF" && (
                        <button
                          type="button"
                          onClick={() => onEditPermissions(user)}
                          className="rounded-lg bg-[#edf4e9] px-3 py-2 text-xs font-medium text-[#315b3d] hover:bg-[#dce8d6]"
                        >
                          دسترسی‌ها
                        </button>
                      )}

                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => void handleStatusToggle(user)}
                        className={`rounded-lg px-3 py-2 text-xs font-medium disabled:opacity-50 ${
                          user.status === "ACTIVE"
                            ? "bg-red-50 text-red-600 hover:bg-red-100"
                            : "bg-[#edf4e9] text-[#315b3d] hover:bg-[#dce8d6]"
                        }`}
                      >
                        {user.status === "ACTIVE" ? "مسدودسازی" : "فعال‌سازی"}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {users.length > 0 && (
        <div className="border-t border-[#f0f0eb] px-4 py-3 text-xs text-gray-400">
          نمایش {users.length.toLocaleString("fa-IR")} کاربر
        </div>
      )}
    </section>
  );
}
