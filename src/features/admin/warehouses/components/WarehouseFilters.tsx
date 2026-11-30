"use client";

import { Search } from "lucide-react";

import type { WarehouseStatusFilter } from "../types/warehouse.types";

interface WarehouseFiltersProps {
  search: string;
  status: WarehouseStatusFilter;
  hasFilters: boolean;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: WarehouseStatusFilter) => void;
  onReset: () => void;
}

/**
 * Renders warehouse search and status filters.
 */
export default function WarehouseFilters({
  search,
  status,
  hasFilters,
  onSearchChange,
  onStatusChange,
  onReset,
}: WarehouseFiltersProps) {
  const filters: {
    value: WarehouseStatusFilter;
    label: string;
  }[] = [
    { value: "all", label: "همه" },
    { value: "active", label: "فعال" },
    { value: "inactive", label: "غیرفعال" },
  ];

  return (
    <div className="flex flex-col gap-3 border-b border-[#f0f0eb] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="جست‌وجوی نام، کد یا شناسه انبار..."
          aria-label="جست‌وجوی انبار"
          className="min-h-11 w-full rounded-xl border border-[#eae9e3] pr-10 pl-3 text-sm outline-none transition focus:border-[#78936e]"
        />
      </div>

      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => onStatusChange(filter.value)}
            aria-pressed={status === filter.value}
            className={`rounded-xl px-4 py-2.5 text-sm transition ${
              status === filter.value
                ? "bg-[#edf4e9] font-semibold text-[#123f35]"
                : "bg-[#f7f8f5] text-gray-500 hover:bg-gray-100"
            }`}
          >
            {filter.label}
          </button>
        ))}

        {hasFilters && (
          <button
            type="button"
            onClick={onReset}
            className="rounded-xl px-3 py-2.5 text-xs text-gray-400 hover:bg-gray-50"
          >
            پاک کردن
          </button>
        )}
      </div>
    </div>
  );
}
