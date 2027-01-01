"use client";

import { Search } from "lucide-react";
import type { BannerFiltersProps } from "./banners-table.types";

/**
 * Renders the search input and status and placement filters.
 *
 * @param props - Current filter values and update callbacks.
 * @returns The banner filtering controls.
 */
export default function BannerFilters({
  search,
  statusFilter,
  placementFilter,
  onSearchChange,
  onStatusChange,
  onPlacementChange,
}: BannerFiltersProps) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-4">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="relative md:col-span-1">
          <Search
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={search}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="جست‌وجوی عنوان بنر..."
            className="w-full rounded-xl border border-[#eae9e3] py-3 pr-10 pl-4 text-sm outline-none focus:border-[#78936e]"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(event) =>
            onStatusChange(event.target.value as typeof statusFilter)
          }
          className="rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm outline-none focus:border-[#78936e]"
        >
          <option value="all">همه وضعیت‌ها</option>
          <option value="active">فعال</option>
          <option value="inactive">غیرفعال</option>
          <option value="scheduled">زمان‌بندی‌شده</option>
        </select>

        <select
          value={placementFilter}
          onChange={(event) =>
            onPlacementChange(event.target.value as typeof placementFilter)
          }
          className="rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm outline-none focus:border-[#78936e]"
        >
          <option value="all">همه جایگاه‌ها</option>
          <option value="hero">بنر اصلی</option>
          <option value="middle">بخش میانی</option>
          <option value="bottom">بخش پایینی</option>
          <option value="sidebar">سایدبار</option>
        </select>
      </div>
    </div>
  );
}
