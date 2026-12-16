"use client";

import { RefreshCw, Warehouse } from "lucide-react";

import type { AdminWarehouse } from "../types/warehouse.types";

import WarehouseMobileList from "./WarehouseMobileList";
import WarehouseTable from "./WarehouseTable";

interface WarehouseListContentProps {
  warehouses: AdminWarehouse[];
  totalWarehouses: number;
  loading: boolean;
  error: boolean;
  pending: boolean;
  canCreate: boolean;
  onRetry: () => void;
  onCreate: () => void;
  onEdit: (warehouse: AdminWarehouse) => void;
  onToggleStatus: (warehouse: AdminWarehouse) => void;
  onDelete: (warehouse: AdminWarehouse) => void;
}

/**
 * Handles warehouse list states and responsive list presentation.
 */
export default function WarehouseListContent({
  warehouses,
  totalWarehouses,
  loading,
  error,
  pending,
  canCreate,
  onRetry,
  onCreate,
  onEdit,
  onToggleStatus,
  onDelete,
}: WarehouseListContentProps) {
  if (loading) {
    return (
      <div className="flex min-h-52 items-center justify-center gap-2 text-sm text-gray-400">
        <RefreshCw size={17} className="animate-spin" />
        در حال دریافت فهرست انبارها...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-52 flex-col items-center justify-center gap-3 px-4 text-center">
        <p className="text-sm text-red-500">دریافت فهرست انبارها ناموفق بود.</p>

        <button
          type="button"
          onClick={onRetry}
          className="rounded-lg bg-[#f7f8f5] px-4 py-2 text-sm text-[#123f35]"
        >
          تلاش مجدد
        </button>
      </div>
    );
  }

  if (warehouses.length === 0) {
    return (
      <div className="flex min-h-52 flex-col items-center justify-center px-4 text-center">
        <Warehouse size={30} className="text-gray-300" />

        <p className="mt-3 text-sm font-medium text-gray-600">
          {totalWarehouses === 0
            ? "هنوز انباری ثبت نشده است."
            : "انباری با این مشخصات پیدا نشد."}
        </p>

        {totalWarehouses === 0 && canCreate && (
          <button
            type="button"
            onClick={onCreate}
            className="mt-3 text-sm font-medium text-[#456b50] underline underline-offset-4"
          >
            ایجاد اولین انبار
          </button>
        )}
      </div>
    );
  }

  return (
    <>
      <WarehouseTable
        warehouses={warehouses}
        pending={pending}
        onEdit={onEdit}
        onToggleStatus={onToggleStatus}
        onDelete={onDelete}
      />

      <WarehouseMobileList
        warehouses={warehouses}
        pending={pending}
        onEdit={onEdit}
        onToggleStatus={onToggleStatus}
        onDelete={onDelete}
      />
    </>
  );
}
