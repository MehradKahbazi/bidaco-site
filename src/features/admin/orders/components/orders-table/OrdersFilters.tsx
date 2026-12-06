import { Search, SlidersHorizontal, X } from "lucide-react";

import { ADMIN_ORDER_STATUS_LABELS } from "../../types/admin-order-api.types";
import type { AdminOrderStatus } from "../../types/admin-order-api.types";

interface OrdersFiltersProps {
  search: string;
  status: AdminOrderStatus | "";
  fromDate: string;
  toDate: string;
  showFilters: boolean;
  hasActiveFilters: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: AdminOrderStatus | "") => void;
  onFromDateChange: (value: string) => void;
  onToDateChange: (value: string) => void;
  onToggleFilters: () => void;
  onClear: () => void;
}

/**
 * Displays search and server-side order filters.
 *
 * @param props Current filter values and their change handlers.
 * @returns Search input and expandable filter controls.
 */
export default function OrdersFilters({
  search,
  status,
  fromDate,
  toDate,
  showFilters,
  hasActiveFilters,
  onSearchChange,
  onStatusChange,
  onFromDateChange,
  onToDateChange,
  onToggleFilters,
  onClear,
}: OrdersFiltersProps) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="جست‌وجو بر اساس شماره سفارش، شناسه، نام یا موبایل..."
            className="h-11 w-full rounded-xl border border-[#eae9e3] bg-[#fffefb] pr-10 pl-4 text-sm outline-none transition focus:border-[#78936e]"
          />
        </div>

        <button
          type="button"
          onClick={onToggleFilters}
          className={`flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm transition ${
            showFilters || hasActiveFilters
              ? "border-[#123f35] bg-[#edf4e9] text-[#123f35]"
              : "border-[#eae9e3] text-gray-600 hover:bg-gray-50"
          }`}
        >
          <SlidersHorizontal size={17} />
          فیلترها
          {hasActiveFilters && (
            <span className="h-2 w-2 rounded-full bg-[#78936e]" />
          )}
        </button>
      </div>

      {showFilters && (
        <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#eae9e3] pt-4 sm:grid-cols-2 xl:grid-cols-4">
          <div>
            <label className="mb-1.5 block text-xs text-gray-500">
              وضعیت سفارش
            </label>

            <select
              value={status}
              onChange={(event) =>
                onStatusChange(event.target.value as AdminOrderStatus | "")
              }
              className="h-10 w-full rounded-xl border border-[#eae9e3] bg-white px-3 text-sm outline-none focus:border-[#78936e]"
            >
              <option value="">همه وضعیت‌ها</option>

              {Object.entries(ADMIN_ORDER_STATUS_LABELS).map(
                ([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ),
              )}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-gray-500">
              از تاریخ
            </label>

            <input
              type="date"
              value={fromDate}
              max={toDate || undefined}
              onChange={(event) => onFromDateChange(event.target.value)}
              className="h-10 w-full rounded-xl border border-[#eae9e3] bg-white px-3 text-sm outline-none focus:border-[#78936e]"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs text-gray-500">
              تا تاریخ
            </label>

            <input
              type="date"
              value={toDate}
              min={fromDate || undefined}
              onChange={(event) => onToDateChange(event.target.value)}
              className="h-10 w-full rounded-xl border border-[#eae9e3] bg-white px-3 text-sm outline-none focus:border-[#78936e]"
            />
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={onClear}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-xl text-sm text-gray-500 transition hover:bg-gray-50 hover:text-red-600"
            >
              <X size={16} />
              پاک کردن فیلترها
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
