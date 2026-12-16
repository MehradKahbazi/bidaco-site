"use client";

import { useMemo, useState } from "react";
import { Plus } from "lucide-react";

import {
  useAdminWarehouseList,
  useCreateAdminWarehouse,
  useDeleteAdminWarehouse,
  useUpdateAdminWarehouse,
} from "../hooks/warehouses.queries";

import type {
  AdminWarehouse,
  CreateWarehousePayload,
  WarehouseStatusFilter,
} from "../types/warehouse.types";

import WarehouseDeleteDialog from "./WarehouseDeleteDialog";
import WarehouseFormDialog from "./WarehouseFormDialog";
import WarehouseStatistics from "./WarehouseStatistics";
import WarehouseFilters from "./WarehouseFilters";
import WarehouseListContent from "./WarehouseListContent";
import { useAdminPermission } from "../../contexts/AdminPermissionsContext";

/**
 * Main warehouse administration page.
 *
 * Coordinates warehouse queries, filters, CRUD mutations and dialogs.
 */
export default function WarehousesManager() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<WarehouseStatusFilter>("all");

  const [warehouseToEdit, setWarehouseToEdit] = useState<AdminWarehouse | null>(
    null,
  );

  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const [warehouseToDelete, setWarehouseToDelete] =
    useState<AdminWarehouse | null>(null);

  const [notice, setNotice] = useState("");

  const canCreate = useAdminPermission("warehouses.create");

  const warehousesQuery = useAdminWarehouseList();

  const createMutation = useCreateAdminWarehouse();
  const updateMutation = useUpdateAdminWarehouse();
  const deleteMutation = useDeleteAdminWarehouse();

  const warehouses: AdminWarehouse[] = warehousesQuery.data ?? [];

  const isMutating =
    createMutation.isPending ||
    updateMutation.isPending ||
    deleteMutation.isPending;

  /**
   * Filters warehouses by name, code, identifier and active status.
   */
  const filteredWarehouses = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return warehouses.filter((warehouse) => {
      const searchMatch =
        !normalizedSearch ||
        warehouse.name.toLowerCase().includes(normalizedSearch) ||
        warehouse.code.toLowerCase().includes(normalizedSearch) ||
        String(warehouse.id).includes(normalizedSearch);

      const statusMatch =
        status === "all" ||
        (status === "active" && warehouse.active) ||
        (status === "inactive" && !warehouse.active);

      return searchMatch && statusMatch;
    });
  }, [warehouses, search, status]);

  const mutationError =
    createMutation.error ?? updateMutation.error ?? deleteMutation.error;

  const errorMessage =
    mutationError instanceof Error
      ? mutationError.message
      : warehousesQuery.error instanceof Error
        ? warehousesQuery.error.message
        : "";

  /**
   * Opens the create dialog and clears previous mutation errors.
   */
  function handleOpenCreate() {
    createMutation.reset();
    setNotice("");
    setIsCreateOpen(true);
  }

  /**
   * Opens the edit dialog for the selected warehouse.
   */
  function handleOpenEdit(warehouse: AdminWarehouse) {
    updateMutation.reset();
    setNotice("");
    setWarehouseToEdit(warehouse);
  }

  /**
   * Opens the delete confirmation dialog.
   */
  function handleOpenDelete(warehouse: AdminWarehouse) {
    deleteMutation.reset();
    setNotice("");
    setWarehouseToDelete(warehouse);
  }

  /**
   * Creates a warehouse and closes the form after success.
   */
  async function handleCreate(payload: CreateWarehousePayload) {
    try {
      await createMutation.mutateAsync(payload);

      setIsCreateOpen(false);
      setNotice("انبار جدید با موفقیت ایجاد شد.");
    } catch {
      // Mutation errors are displayed in the page.
    }
  }

  /**
   * Updates the selected warehouse.
   */
  async function handleUpdate(payload: CreateWarehousePayload) {
    if (!warehouseToEdit) {
      return;
    }

    try {
      await updateMutation.mutateAsync({
        warehouseId: warehouseToEdit.id,
        payload,
      });

      setWarehouseToEdit(null);
      setNotice("اطلاعات انبار با موفقیت به‌روزرسانی شد.");
    } catch {
      // Mutation errors are displayed in the page.
    }
  }

  /**
   * Toggles the active status of a warehouse.
   */
  async function handleToggleStatus(warehouse: AdminWarehouse) {
    setNotice("");

    try {
      await updateMutation.mutateAsync({
        warehouseId: warehouse.id,
        payload: {
          active: !warehouse.active,
        },
      });

      setNotice(
        `انبار «${warehouse.name}» ${
          warehouse.active ? "غیرفعال" : "فعال"
        } شد.`,
      );
    } catch {
      // Mutation errors are displayed in the page.
    }
  }

  /**
   * Deletes the selected warehouse.
   */
  async function handleDelete() {
    if (!warehouseToDelete) {
      return;
    }

    try {
      await deleteMutation.mutateAsync(warehouseToDelete.id);

      setNotice(`انبار «${warehouseToDelete.name}» حذف شد.`);
      setWarehouseToDelete(null);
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

  const hasFilters = Boolean(search.trim()) || status !== "all";

  /**
   * Clears mutation errors and retries the warehouse query.
   */
  function handleRetry() {
    createMutation.reset();
    updateMutation.reset();
    deleteMutation.reset();

    void warehousesQuery.refetch();
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            مدیریت انبارها
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            ایجاد، ویرایش و مدیریت وضعیت انبارهای فروشگاه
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
            انبار جدید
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

      <WarehouseStatistics warehouses={warehouses} />

      <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
        <WarehouseFilters
          search={search}
          status={status}
          hasFilters={hasFilters}
          onSearchChange={setSearch}
          onStatusChange={setStatus}
          onReset={resetFilters}
        />

        <WarehouseListContent
          warehouses={filteredWarehouses}
          totalWarehouses={warehouses.length}
          loading={warehousesQuery.isLoading}
          error={warehousesQuery.isError}
          pending={isMutating}
          canCreate={canCreate}
          onRetry={() => void warehousesQuery.refetch()}
          onCreate={handleOpenCreate}
          onEdit={handleOpenEdit}
          onToggleStatus={handleToggleStatus}
          onDelete={handleOpenDelete}
        />

        <div className="border-t border-[#f0f0eb] px-4 py-3 text-xs text-gray-400 sm:px-5">
          نمایش {filteredWarehouses.length.toLocaleString("fa-IR")} انبار از{" "}
          {warehouses.length.toLocaleString("fa-IR")} انبار
        </div>
      </section>

      {isCreateOpen && (
        <WarehouseFormDialog
          warehouse={null}
          pending={createMutation.isPending}
          onClose={() => setIsCreateOpen(false)}
          onSubmit={handleCreate}
        />
      )}

      {warehouseToEdit && (
        <WarehouseFormDialog
          key={warehouseToEdit.id}
          warehouse={warehouseToEdit}
          pending={updateMutation.isPending}
          onClose={() => setWarehouseToEdit(null)}
          onSubmit={handleUpdate}
        />
      )}

      {warehouseToDelete && (
        <WarehouseDeleteDialog
          warehouse={warehouseToDelete}
          pending={deleteMutation.isPending}
          onClose={() => setWarehouseToDelete(null)}
          onConfirm={() => void handleDelete()}
        />
      )}
    </div>
  );
}
