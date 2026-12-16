"use client";

import { useMemo, useState } from "react";
import { Plus, Pencil, Trash2, Truck } from "lucide-react";

import {
  useAdminShippingMethodList,
  useCreateAdminShippingMethod,
  useDeleteAdminShippingMethod,
  useUpdateAdminShippingMethod,
} from "../hooks/shipping.queries";

import type {
  AdminShippingMethod,
  CreateShippingMethodPayload,
  ShippingMethodStatusFilter,
} from "../types/shipping.types";

import { useAdminPermission } from "../../contexts/AdminPermissionsContext";
import ShippingMethodFormDialog from "./ShippingMethodFormDialog";

/**
 * Formats a shipping price using Persian locale digits.
 *
 * @param price - Integer monetary amount.
 * @returns Formatted price with the toman currency label.
 */
function formatPrice(price: string): string {
  try {
    return `${new Intl.NumberFormat("fa-IR").format(BigInt(price))} تومان`;
  } catch {
    return "نامعتبر";
  }
}

/**
 * Main shipping method administration page.
 *
 * Coordinates shipping method queries, filters, CRUD mutations and dialogs.
 *
 * @returns Shipping method management interface.
 */
export default function ShippingMethodsManager() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<ShippingMethodStatusFilter>("all");

  const [shippingMethodToEdit, setShippingMethodToEdit] =
    useState<AdminShippingMethod | null>(null);

  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const [shippingMethodToDelete, setShippingMethodToDelete] =
    useState<AdminShippingMethod | null>(null);

  const [notice, setNotice] = useState("");

  const canCreate = useAdminPermission("shipping.create");
  const canUpdate = useAdminPermission("shipping.update");
  const canDelete = useAdminPermission("shipping.delete");

  const methodsQuery = useAdminShippingMethodList();

  const createMutation = useCreateAdminShippingMethod();
  const updateMutation = useUpdateAdminShippingMethod();
  const deleteMutation = useDeleteAdminShippingMethod();

  const methods: AdminShippingMethod[] = methodsQuery.data ?? [];

  const isMutating =
    createMutation.isPending ||
    updateMutation.isPending ||
    deleteMutation.isPending;

  const filteredMethods = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return methods.filter((method) => {
      const searchMatch =
        !normalizedSearch ||
        method.name.toLowerCase().includes(normalizedSearch) ||
        String(method.id).includes(normalizedSearch);

      const statusMatch =
        status === "all" ||
        (status === "active" && method.active) ||
        (status === "inactive" && !method.active);

      return searchMatch && statusMatch;
    });
  }, [methods, search, status]);

  const mutationError =
    createMutation.error ?? updateMutation.error ?? deleteMutation.error;

  const errorMessage =
    mutationError instanceof Error
      ? mutationError.message
      : methodsQuery.error instanceof Error
        ? methodsQuery.error.message
        : "";

  /**
   * Opens the create dialog and clears previous errors.
   */
  function handleOpenCreate() {
    if (!canCreate) return;

    createMutation.reset();
    setNotice("");
    setIsCreateOpen(true);
  }

  /**
   * Opens the edit dialog for the selected shipping method.
   *
   * @param method - Shipping method to edit.
   */
  function handleOpenEdit(method: AdminShippingMethod) {
    if (!canUpdate) return;

    updateMutation.reset();
    setNotice("");
    setShippingMethodToEdit(method);
  }

  /**
   * Opens the deletion confirmation dialog.
   *
   * @param method - Shipping method selected for deletion.
   */
  function handleOpenDelete(method: AdminShippingMethod) {
    if (!canDelete) return;

    deleteMutation.reset();
    setNotice("");
    setShippingMethodToDelete(method);
  }

  /**
   * Creates a shipping method and closes the form after success.
   *
   * @param payload - Shipping method data.
   * @returns Promise resolved after creation.
   */
  async function handleCreate(
    payload: CreateShippingMethodPayload,
  ): Promise<void> {
    if (!canCreate) return;

    try {
      await createMutation.mutateAsync(payload);

      setIsCreateOpen(false);
      setNotice("روش ارسال جدید با موفقیت ایجاد شد.");
    } catch {
      // Mutation errors are displayed in the page.
    }
  }

  /**
   * Updates the selected shipping method.
   *
   * @param payload - Updated shipping method data.
   * @returns Promise resolved after update.
   */
  async function handleUpdate(
    payload: CreateShippingMethodPayload,
  ): Promise<void> {
    if (!canUpdate || !shippingMethodToEdit) {
      return;
    }

    try {
      await updateMutation.mutateAsync({
        shippingMethodId: shippingMethodToEdit.id,
        payload,
      });

      setShippingMethodToEdit(null);
      setNotice("اطلاعات روش ارسال با موفقیت به‌روزرسانی شد.");
    } catch {
      // Mutation errors are displayed in the page.
    }
  }

  /**
   * Toggles the active status of a shipping method.
   *
   * @param method - Shipping method whose status should change.
   */
  async function handleToggleStatus(
    method: AdminShippingMethod,
  ): Promise<void> {
    if (!canUpdate) return;

    setNotice("");

    try {
      await updateMutation.mutateAsync({
        shippingMethodId: method.id,
        payload: {
          active: !method.active,
        },
      });

      setNotice(
        `روش ارسال «${method.name}» ${method.active ? "غیرفعال" : "فعال"} شد.`,
      );
    } catch {
      // Mutation errors are displayed in the page.
    }
  }

  /**
   * Deletes the selected shipping method.
   */
  async function handleDelete(): Promise<void> {
    if (!canDelete || !shippingMethodToDelete) {
      return;
    }

    try {
      await deleteMutation.mutateAsync(shippingMethodToDelete.id);

      setNotice(`روش ارسال «${shippingMethodToDelete.name}» حذف شد.`);

      setShippingMethodToDelete(null);
    } catch {
      // Backend dependency errors are displayed in the page.
    }
  }

  /**
   * Resets the listing filters.
   */
  function resetFilters() {
    setSearch("");
    setStatus("all");
  }

  /**
   * Clears mutation errors and retries the shipping method query.
   */
  function handleRetry() {
    createMutation.reset();
    updateMutation.reset();
    deleteMutation.reset();

    void methodsQuery.refetch();
  }

  const hasFilters = Boolean(search.trim()) || status !== "all";

  const statistics = {
    total: methods.length,
    active: methods.filter((method) => method.active).length,
    inactive: methods.filter((method) => !method.active).length,
  };

  const hasAnyOperationPermission = canUpdate || canDelete;

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            روش‌های ارسال
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            تعریف هزینه ارسال و مدیریت روش‌های قابل انتخاب در زمان خرید
          </p>
        </div>

        {canCreate && (
          <button
            type="button"
            onClick={handleOpenCreate}
            disabled={isMutating}
            className="inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1b5548] disabled:opacity-50"
          >
            <Plus size={17} />
            روش ارسال جدید
          </button>
        )}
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
            className="text-lg leading-none"
          >
            ×
          </button>
        </div>
      )}

      {errorMessage && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <span>{errorMessage}</span>

          <button
            type="button"
            onClick={handleRetry}
            aria-label="تلاش مجدد"
            className="shrink-0 underline underline-offset-4"
          >
            تلاش مجدد
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#eae9e3] bg-white p-5">
          <p className="text-sm text-gray-500">کل روش‌های ارسال</p>

          <p className="mt-2 text-2xl font-bold text-[#123f35]">
            {statistics.total.toLocaleString("fa-IR")}
          </p>
        </div>

        <div className="rounded-2xl border border-[#dce8d6] bg-[#f8fbf6] p-5">
          <p className="text-sm text-gray-500">روش‌های فعال</p>

          <p className="mt-2 text-2xl font-bold text-[#315b3d]">
            {statistics.active.toLocaleString("fa-IR")}
          </p>
        </div>

        <div className="rounded-2xl border border-[#eae9e3] bg-white p-5">
          <p className="text-sm text-gray-500">روش‌های غیرفعال</p>

          <p className="mt-2 text-2xl font-bold text-gray-500">
            {statistics.inactive.toLocaleString("fa-IR")}
          </p>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#eae9e3] p-4 sm:flex-row sm:items-center sm:justify-between">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="جستجو بر اساس نام یا شناسه..."
            className="min-h-11 w-full rounded-xl border border-[#eae9e3] px-3 text-sm outline-none focus:border-[#78936e] sm:max-w-sm"
          />

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={status}
              onChange={(event) =>
                setStatus(event.target.value as ShippingMethodStatusFilter)
              }
              className="min-h-11 rounded-xl border border-[#eae9e3] bg-white px-3 text-sm outline-none focus:border-[#78936e]"
            >
              <option value="all">همه وضعیت‌ها</option>
              <option value="active">فعال</option>
              <option value="inactive">غیرفعال</option>
            </select>

            {hasFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-11 rounded-xl px-3 text-sm text-gray-500 hover:bg-gray-50"
              >
                پاک‌کردن فیلترها
              </button>
            )}
          </div>
        </div>

        {methodsQuery.isLoading ? (
          <div className="px-4 py-16 text-center text-sm text-gray-500">
            در حال دریافت روش‌های ارسال...
          </div>
        ) : methodsQuery.isError && !methods.length ? (
          <div className="px-4 py-16 text-center">
            <p className="text-sm text-red-600">
              دریافت روش‌های ارسال با خطا مواجه شد.
            </p>

            <button
              type="button"
              onClick={handleRetry}
              className="mt-3 text-sm font-semibold text-[#123f35] underline"
            >
              تلاش مجدد
            </button>
          </div>
        ) : filteredMethods.length === 0 ? (
          <div className="px-4 py-16 text-center">
            <Truck className="mx-auto text-gray-300" size={34} />

            <p className="mt-3 font-semibold text-gray-700">
              {methods.length === 0
                ? "هنوز روش ارسالی تعریف نشده است."
                : "روش ارسالی با این فیلترها پیدا نشد."}
            </p>

            {methods.length === 0 && canCreate && (
              <p className="mt-2 text-sm text-gray-400">
                برای نمایش روش‌های ارسال در checkout، اولین روش را ایجاد کن.
              </p>
            )}
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[680px] text-right text-sm">
                <thead className="bg-[#f8f9f6] text-xs text-gray-500">
                  <tr>
                    <th className="px-5 py-4 font-semibold">روش ارسال</th>

                    <th className="px-5 py-4 font-semibold">هزینه</th>

                    <th className="px-5 py-4 font-semibold">وضعیت</th>

                    {hasAnyOperationPermission && (
                      <th className="px-5 py-4 text-left font-semibold">
                        عملیات
                      </th>
                    )}
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#f0f0eb]">
                  {filteredMethods.map((method) => (
                    <tr key={method.id} className="hover:bg-[#fcfcfa]">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#315b3d]">
                            <Truck size={19} />
                          </span>

                          <div>
                            <p className="font-semibold text-gray-800">
                              {method.name}
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                              شناسه: {method.id.toLocaleString("fa-IR")}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 font-medium text-gray-700">
                        {formatPrice(method.price)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                            method.active
                              ? "bg-[#edf4e9] text-[#315b3d]"
                              : "bg-gray-100 text-gray-500"
                          }`}
                        >
                          {method.active ? "فعال" : "غیرفعال"}
                        </span>
                      </td>

                      {hasAnyOperationPermission && (
                        <td className="px-5 py-4">
                          <div className="flex items-center justify-end gap-2">
                            {canUpdate && (
                              <>
                                <button
                                  type="button"
                                  onClick={() =>
                                    void handleToggleStatus(method)
                                  }
                                  disabled={isMutating}
                                  className="rounded-lg px-2.5 py-2 text-xs font-medium text-[#456b50] hover:bg-[#edf4e9] disabled:opacity-50"
                                >
                                  {method.active ? "غیرفعال‌سازی" : "فعال‌سازی"}
                                </button>

                                <button
                                  type="button"
                                  onClick={() => handleOpenEdit(method)}
                                  disabled={isMutating}
                                  aria-label="ویرایش روش ارسال"
                                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-[#123f35] disabled:opacity-50"
                                >
                                  <Pencil size={17} />
                                </button>
                              </>
                            )}

                            {canDelete && (
                              <button
                                type="button"
                                onClick={() => handleOpenDelete(method)}
                                disabled={isMutating}
                                aria-label="حذف روش ارسال"
                                className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-50"
                              >
                                <Trash2 size={17} />
                              </button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="border-t border-[#f0f0eb] px-4 py-3 text-xs text-gray-400 sm:px-5">
              نمایش {filteredMethods.length.toLocaleString("fa-IR")} روش از{" "}
              {methods.length.toLocaleString("fa-IR")} روش ارسال
            </div>
          </>
        )}
      </section>

      {canCreate && isCreateOpen && (
        <ShippingMethodFormDialog
          shippingMethod={null}
          pending={createMutation.isPending}
          onClose={() => setIsCreateOpen(false)}
          onSubmit={handleCreate}
        />
      )}

      {canUpdate && shippingMethodToEdit && (
        <ShippingMethodFormDialog
          key={shippingMethodToEdit.id}
          shippingMethod={shippingMethodToEdit}
          pending={updateMutation.isPending}
          onClose={() => setShippingMethodToEdit(null)}
          onSubmit={handleUpdate}
        />
      )}

      {canDelete && shippingMethodToDelete && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-black/40 p-4"
          onMouseDown={(event) => {
            if (
              event.target === event.currentTarget &&
              !deleteMutation.isPending
            ) {
              setShippingMethodToDelete(null);
            }
          }}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="shipping-delete-title"
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl sm:p-6"
          >
            <h2 id="shipping-delete-title" className="font-bold text-gray-800">
              حذف روش ارسال
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              آیا از حذف روش ارسال «
              <strong>{shippingMethodToDelete.name}</strong>» مطمئن هستی؟
            </p>

            <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs leading-6 text-amber-800">
              اگر این روش در سفارش‌های قبلی استفاده شده باشد، بک‌اند اجازه حذف
              آن را نمی‌دهد. در این شرایط می‌توانی آن را غیرفعال کنی.
            </p>

            {deleteMutation.error instanceof Error && (
              <p role="alert" className="mt-3 text-sm text-red-600">
                {deleteMutation.error.message}
              </p>
            )}

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setShippingMethodToDelete(null)}
                disabled={deleteMutation.isPending}
                className="flex-1 rounded-xl border border-[#eae9e3] px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50"
              >
                انصراف
              </button>

              <button
                type="button"
                onClick={() => void handleDelete()}
                disabled={deleteMutation.isPending}
                className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-medium text-white hover:bg-red-700 disabled:opacity-60"
              >
                {deleteMutation.isPending ? "در حال حذف..." : "حذف روش ارسال"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
