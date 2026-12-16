"use client";

import { useMemo, useState } from "react";
import { X } from "lucide-react";

import {
  useAdminPermissionCatalog,
  useAdminUserPermissions,
} from "../hooks/admin-users.queries";

import { useReplaceAdminUserPermissions } from "../hooks/admin-users.mutations";

import type { AdminUser } from "../types/admin-users.types";

import {
  getUserName,
  permissionActionLabels,
  permissionGroupLabels,
} from "../utils/admin-users.utils";

type StaffPermissionsDialogProps = {
  user: AdminUser;
  onClose: () => void;
};

/**
 * Displays and updates the permissions assigned to a STAFF user.
 */
export default function StaffPermissionsDialog({
  user,
  onClose,
}: StaffPermissionsDialogProps) {
  const catalogQuery = useAdminPermissionCatalog();
  const permissionsQuery = useAdminUserPermissions(user.id);
  const mutation = useReplaceAdminUserPermissions();

  const [selectedPermissions, setSelectedPermissions] = useState<
    string[] | null
  >(null);

  const catalog = catalogQuery.data ?? [];
  const assignedPermissions = permissionsQuery.data ?? [];

  const selected = selectedPermissions ?? assignedPermissions;

  const groupedPermissions = useMemo(() => {
    const groups = new Map<string, string[]>();

    for (const code of catalog) {
      const separatorIndex = code.lastIndexOf(".");
      const group = code.slice(0, separatorIndex);

      const current = groups.get(group) ?? [];
      current.push(code);
      groups.set(group, current);
    }

    return Array.from(groups.entries());
  }, [catalog]);

  function togglePermission(code: string, checked: boolean) {
    setSelectedPermissions((current) => {
      const currentSelection = current ?? assignedPermissions;

      return checked
        ? [...currentSelection, code]
        : currentSelection.filter((item) => item !== code);
    });
  }

  async function handleSave() {
    try {
      await mutation.mutateAsync({
        userId: user.id,
        payload: {
          permissionCodes: selected,
        },
      });

      onClose();
    } catch {
      // Mutation error is rendered in the dialog.
    }
  }

  const isLoading = catalogQuery.isLoading || permissionsQuery.isLoading;
  const hasError = catalogQuery.isError || permissionsQuery.isError;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/40 p-3 sm:p-5">
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="staff-permissions-title"
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
      >
        <header className="flex items-center justify-between gap-3 border-b border-[#eae9e3] p-4 sm:p-5">
          <div>
            <h2
              id="staff-permissions-title"
              className="font-bold text-[#123f35]"
            >
              مدیریت دسترسی‌های کارمند
            </h2>
            <p className="mt-1 text-xs text-gray-500">{getUserName(user)}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
          >
            <X size={19} />
          </button>
        </header>

        {isLoading ? (
          <div className="py-16 text-center text-sm text-gray-500">
            در حال دریافت مجوزها...
          </div>
        ) : hasError ? (
          <div className="p-5">
            <p role="alert" className="text-sm text-red-600">
              دریافت مجوزهای کارمند با خطا مواجه شد.
            </p>

            <button
              type="button"
              onClick={() => {
                void catalogQuery.refetch();
                void permissionsQuery.refetch();
              }}
              className="mt-3 text-sm font-semibold text-[#123f35] underline"
            >
              تلاش مجدد
            </button>
          </div>
        ) : (
          <>
            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
                <span>
                  {selected.length.toLocaleString("fa-IR")} مجوز انتخاب‌شده
                </span>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPermissions(catalog)}
                    className="text-[#456b50] underline underline-offset-4"
                  >
                    انتخاب همه
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedPermissions([])}
                    className="text-red-600 underline underline-offset-4"
                  >
                    حذف همه
                  </button>
                </div>
              </div>

              {groupedPermissions.length === 0 ? (
                <p className="py-8 text-center text-sm text-gray-500">
                  مجوزی در کاتالوگ ثبت نشده است.
                </p>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {groupedPermissions.map(([group, codes]) => (
                    <section
                      key={group}
                      className="rounded-xl border border-[#eae9e3] p-3"
                    >
                      <h3 className="mb-3 text-sm font-bold text-[#123f35]">
                        {permissionGroupLabels[group] ?? group}
                      </h3>

                      <div className="space-y-2.5">
                        {codes.map((code) => {
                          const action = code.slice(code.lastIndexOf(".") + 1);

                          return (
                            <label
                              key={code}
                              className="flex cursor-pointer items-center gap-2 text-sm text-gray-600"
                            >
                              <input
                                type="checkbox"
                                checked={selected.includes(code)}
                                onChange={(event) =>
                                  togglePermission(code, event.target.checked)
                                }
                                className="size-4 accent-[#123f35]"
                              />

                              <span>
                                {permissionActionLabels[action] ?? action}
                              </span>

                              <span
                                className="mr-auto text-[10px] text-gray-400"
                                dir="ltr"
                              >
                                {code}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </div>

            <footer className="flex flex-wrap items-center justify-end gap-2 border-t border-[#eae9e3] p-4">
              {mutation.isError && (
                <p role="alert" className="ml-auto text-sm text-red-600">
                  {mutation.error instanceof Error
                    ? mutation.error.message
                    : "ذخیره مجوزها انجام نشد."}
                </p>
              )}

              <button
                type="button"
                onClick={onClose}
                disabled={mutation.isPending}
                className="rounded-xl border border-[#eae9e3] px-4 py-2.5 text-sm text-gray-600"
              >
                انصراف
              </button>

              <button
                type="button"
                onClick={() => void handleSave()}
                disabled={mutation.isPending}
                className="rounded-xl bg-[#123f35] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                {mutation.isPending ? "در حال ذخیره..." : "ذخیره دسترسی‌ها"}
              </button>
            </footer>
          </>
        )}
      </section>
    </div>
  );
}
