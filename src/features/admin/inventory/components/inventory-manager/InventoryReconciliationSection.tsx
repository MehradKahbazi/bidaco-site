"use client";

import { useMemo, useState } from "react";
import { ShieldAlert, CheckCircle2 } from "lucide-react";

import type { InventoryWarehouse } from "../../types/inventory.types";

import type { InventoryReconciliationStatus } from "../../types/inventory-reconciliation.types";

import { useAdminInventoryReconciliation } from "../../hooks/inventory-reconciliation.queries";

import { INVENTORY_PAGE_SIZE } from "./inventory-manager.constants";

import InventoryPagination from "./InventoryPagination";
import InventoryReconciliationFilters from "./InventoryReconciliationFilters";
import InventoryReconciliationRecordCard from "./InventoryReconciliationRecordCard";
import InventoryReconciliationSummary from "./InventoryReconciliationSummary";

interface InventoryReconciliationSectionProps {
  warehouses: InventoryWarehouse[];
  warehousesLoading: boolean;
  warehousesError?: string;
}

/**
 * Displays inventory reconciliation results and coordinates filters.
 *
 * This component is read-only and never modifies inventory data.
 */
export default function InventoryReconciliationSection({
  warehouses,
  warehousesLoading,
  warehousesError,
}: InventoryReconciliationSectionProps) {
  const [search, setSearch] = useState("");
  const [warehouseId, setWarehouseId] = useState("");
  const [status, setStatus] = useState<InventoryReconciliationStatus | "all">(
    "all",
  );
  const [page, setPage] = useState(1);

  const query = useMemo(
    () => ({
      page,
      limit: INVENTORY_PAGE_SIZE,
      search: search.trim() || undefined,
      warehouseId: warehouseId ? Number(warehouseId) : undefined,
      status: status === "all" ? undefined : status,
    }),
    [page, search, warehouseId, status],
  );

  const reconciliationResult = useAdminInventoryReconciliation(query);

  const data = reconciliationResult.data;
  const records = data?.items ?? [];
  const meta = data?.meta;

  const error =
    reconciliationResult.error instanceof Error
      ? reconciliationResult.error.message
      : undefined;

  /**
   * Resets all reconciliation filters.
   */
  function resetFilters() {
    setSearch("");
    setWarehouseId("");
    setStatus("all");
    setPage(1);
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
      <div className="space-y-5 border-b border-[#f0f0eb] p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
            <ShieldAlert size={20} />
          </div>

          <div>
            <h2 className="font-bold text-gray-800">
              کنترل صحت موجودی و تاریخچه گردش کالا
            </h2>

            <p className="mt-1 text-xs leading-6 text-gray-500">
              مقایسه موجودی فعلی با تاریخچه گردش، بررسی پیوستگی عملیات و شناسایی
              مغایرت‌های موجودی.
            </p>
          </div>
        </div>

        <InventoryReconciliationSummary summary={data?.summary} />

        <InventoryReconciliationFilters
          search={search}
          warehouseId={warehouseId}
          status={status}
          warehouses={warehouses}
          warehousesLoading={warehousesLoading}
          warehousesError={warehousesError}
          onSearchChange={(value) => {
            setSearch(value);
            setPage(1);
          }}
          onWarehouseChange={(value) => {
            setWarehouseId(value);
            setPage(1);
          }}
          onStatusChange={(value) => {
            setStatus(value);
            setPage(1);
          }}
          onReset={resetFilters}
        />
      </div>

      {error ? (
        <div role="alert" className="p-8 text-center text-sm text-red-600">
          دریافت گزارش مغایرت موجودی ناموفق بود: {error}
        </div>
      ) : reconciliationResult.isLoading ? (
        <div className="p-10 text-center text-sm text-gray-500">
          در حال بررسی صحت موجودی و تاریخچه گردش کالا...
        </div>
      ) : records.length === 0 ? (
        <div className="p-10 text-center">
          <CheckCircle2 size={28} className="mx-auto text-[#315b3d]" />

          <p className="mt-3 text-sm font-medium text-gray-700">
            رکوردی برای این فیلتر پیدا نشد.
          </p>
        </div>
      ) : (
        <div className="space-y-3 p-3 sm:p-4">
          {records.map((record) => (
            <InventoryReconciliationRecordCard
              key={`${record.variantId}-${record.warehouseId}`}
              record={record}
            />
          ))}
        </div>
      )}

      <div className="border-t border-[#f0f0eb] px-4 py-3 text-xs text-gray-400">
        نمایش {records.length.toLocaleString("fa-IR")} رکورد از مجموع{" "}
        {(meta?.total ?? 0).toLocaleString("fa-IR")} رکورد
      </div>

      <InventoryPagination
        page={meta?.page ?? page}
        totalPages={meta?.totalPages ?? 1}
        onChange={setPage}
      />
    </section>
  );
}
