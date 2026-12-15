import { RefreshCw, Search } from "lucide-react";

import type { InventoryWarehouse } from "../../types/inventory.types";

import type { InventoryReconciliationStatus } from "../../types/inventory-reconciliation.types";

import { INVENTORY_INPUT_CLASS } from "./inventory-manager.constants";

import { RECONCILIATION_STATUS_LABELS } from "./inventory-reconciliation.constants";

/**
 * Props for reconciliation filters.
 */
interface InventoryReconciliationFiltersProps {
  search: string;
  warehouseId: string;
  status: InventoryReconciliationStatus | "all";
  warehouses: InventoryWarehouse[];
  warehousesLoading: boolean;
  warehousesError?: string;
  onSearchChange: (value: string) => void;
  onWarehouseChange: (value: string) => void;
  onStatusChange: (value: InventoryReconciliationStatus | "all") => void;
  onReset: () => void;
}

/**
 * Displays search and filter controls for reconciliation results.
 */
export default function InventoryReconciliationFilters({
  search,
  warehouseId,
  status,
  warehouses,
  warehousesLoading,
  warehousesError,
  onSearchChange,
  onWarehouseChange,
  onStatusChange,
  onReset,
}: InventoryReconciliationFiltersProps) {
  return (
    <div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="relative sm:col-span-2 lg:col-span-1">
          <Search
            size={17}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="جست‌وجوی محصول یا SKU..."
            className={`${INVENTORY_INPUT_CLASS} pr-10`}
          />
        </div>

        <select
          value={warehouseId}
          onChange={(event) => onWarehouseChange(event.target.value)}
          disabled={warehousesLoading || Boolean(warehousesError)}
          aria-label="فیلتر گزارش بر اساس انبار"
          className={INVENTORY_INPUT_CLASS}
        >
          <option value="">همه انبارها</option>

          {warehouses.map((warehouse) => (
            <option key={warehouse.id} value={warehouse.id}>
              {warehouse.name}
            </option>
          ))}
        </select>

        <select
          value={status}
          onChange={(event) =>
            onStatusChange(
              event.target.value as InventoryReconciliationStatus | "all",
            )
          }
          className={INVENTORY_INPUT_CLASS}
          aria-label="فیلتر بر اساس وضعیت مغایرت"
        >
          <option value="all">همه وضعیت‌ها</option>

          {Object.entries(RECONCILIATION_STATUS_LABELS).map(
            ([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ),
          )}
        </select>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-gray-400">
          گزارش فقط خواندنی است و هیچ تغییری در موجودی یا تاریخچه ایجاد نمی‌کند.
        </p>

        <button
          type="button"
          onClick={onReset}
          className="flex items-center gap-2 rounded-lg border border-[#eae9e3] px-3 py-2 text-xs text-gray-600 transition hover:bg-[#fafbf8]"
        >
          <RefreshCw size={14} />
          پاک کردن فیلترها
        </button>
      </div>

      {warehousesError && (
        <p role="alert" className="mt-3 text-xs text-red-500">
          دریافت فهرست انبارها ناموفق بود: {warehousesError}
        </p>
      )}
    </div>
  );
}
