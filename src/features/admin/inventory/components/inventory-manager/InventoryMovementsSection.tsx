import { RotateCcw, Search } from "lucide-react";

import type {
  InventoryMovement,
  InventoryWarehouse,
} from "../../types/inventory.types";

import InventoryDataState from "./InventoryDataState";
import InventoryMovementRow from "./InventoryMovementRow";
import InventoryPagination from "./InventoryPagination";
import {
  INVENTORY_INPUT_CLASS,
  INVENTORY_MOVEMENT_LABELS,
} from "./inventory-manager.constants";

/**
 * Props for the inventory movement history section.
 */
interface InventoryMovementsSectionProps {
  movements: InventoryMovement[];
  warehouses: InventoryWarehouse[];
  warehousesLoading: boolean;
  warehousesError?: string;
  total: number;
  page: number;
  totalPages: number;
  search: string;
  warehouseId: string;
  variantId: string;
  movementType: string;
  dateFrom: string;
  dateTo: string;
  loading: boolean;
  error?: string;
  onSearchChange: (value: string) => void;
  onWarehouseChange: (value: string) => void;
  onVariantChange: (value: string) => void;
  onTypeChange: (value: string) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onResetFilters: () => void;
  onPageChange: (page: number) => void;
}

/**
 * Displays filtered and paginated inventory movement history.
 */
export default function InventoryMovementsSection({
  movements,
  warehouses,
  warehousesLoading,
  warehousesError,
  total,
  page,
  totalPages,
  search,
  warehouseId,
  variantId,
  movementType,
  dateFrom,
  dateTo,
  loading,
  error,
  onSearchChange,
  onWarehouseChange,
  onVariantChange,
  onTypeChange,
  onDateFromChange,
  onDateToChange,
  onResetFilters,
  onPageChange,
}: InventoryMovementsSectionProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
      <div className="border-b border-[#f0f0eb] p-4 sm:p-5">
        <div className="mb-4">
          <h2 className="font-bold text-gray-800">تاریخچه گردش انبار</h2>
          <p className="mt-1 text-xs text-gray-400">
            آخرین عملیات ثبت‌شده روی موجودی محصولات
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="relative sm:col-span-2 lg:col-span-3">
            <Search
              size={18}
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
            aria-label="فیلتر تاریخچه بر اساس انبار"
            className={INVENTORY_INPUT_CLASS}
          >
            <option value="">همه انبارها</option>

            {warehouses.map((warehouse) => (
              <option key={warehouse.id} value={warehouse.id}>
                {warehouse.name}
                {warehouse.active ? "" : " (غیرفعال)"}
              </option>
            ))}
          </select>

          <input
            type="number"
            min="1"
            value={variantId === "all" ? "" : variantId}
            onChange={(event) => onVariantChange(event.target.value || "all")}
            placeholder="شناسه تنوع محصول"
            className={INVENTORY_INPUT_CLASS}
          />

          <select
            value={movementType}
            onChange={(event) => onTypeChange(event.target.value)}
            className={INVENTORY_INPUT_CLASS}
          >
            <option value="all">همه انواع عملیات</option>

            {Object.entries(INVENTORY_MOVEMENT_LABELS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>

          <div>
            <label
              htmlFor="movement-date-from"
              className="mb-1.5 block text-xs text-gray-500"
            >
              از تاریخ
            </label>

            <input
              id="movement-date-from"
              type="date"
              value={dateFrom}
              max={dateTo || undefined}
              onChange={(event) => onDateFromChange(event.target.value)}
              className={INVENTORY_INPUT_CLASS}
            />
          </div>

          <div>
            <label
              htmlFor="movement-date-to"
              className="mb-1.5 block text-xs text-gray-500"
            >
              تا تاریخ
            </label>

            <input
              id="movement-date-to"
              type="date"
              value={dateTo}
              min={dateFrom || undefined}
              onChange={(event) => onDateToChange(event.target.value)}
              className={INVENTORY_INPUT_CLASS}
            />
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={onResetFilters}
              className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#eae9e3] px-4 text-sm text-gray-600 transition hover:bg-[#fafbf8]"
            >
              <RotateCcw size={15} />
              پاک کردن فیلترها
            </button>
          </div>
        </div>

        {warehousesError && (
          <p role="alert" className="mt-2 text-xs text-red-500">
            دریافت فهرست انبارها ناموفق بود: {warehousesError}
          </p>
        )}
      </div>

      {error || loading || movements.length === 0 ? (
        <InventoryDataState
          loading={loading}
          error={error}
          empty="سابقه‌ای برای این فیلتر ثبت نشده است."
        />
      ) : (
        <div className="divide-y divide-[#f0f0eb]">
          {movements.map((movement) => (
            <InventoryMovementRow key={movement.id} movement={movement} />
          ))}
        </div>
      )}

      <div className="border-t border-[#f0f0eb] px-4 py-3 text-xs text-gray-400 sm:px-5">
        نمایش {movements.length.toLocaleString("fa-IR")} عملیات از مجموع{" "}
        {total.toLocaleString("fa-IR")} عملیات
      </div>

      <InventoryPagination
        page={page}
        totalPages={totalPages}
        onChange={onPageChange}
      />
    </section>
  );
}
