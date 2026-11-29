import { Search } from "lucide-react";

import type { CategoryStatusFilter } from "../types/category-list.types";

interface CategoryFiltersProps {
  search: string;
  status: CategoryStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: CategoryStatusFilter) => void;
}

/**
 * Renders category search and status filters.
 */
export default function CategoryFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: CategoryFiltersProps) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-[#eae9e3] bg-white p-4 sm:flex-row">
      <div className="relative flex-1">
        <Search
          size={18}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="جست‌وجوی نام، شناسه یا آدرس دسته‌بندی..."
          aria-label="جست‌وجوی دسته‌بندی‌ها"
          className="w-full rounded-xl border border-[#eae9e3] py-3 pl-4 pr-10 text-sm outline-none transition focus:border-[#78936e]"
        />
      </div>

      <select
        value={status}
        onChange={(event) =>
          onStatusChange(event.target.value as CategoryStatusFilter)
        }
        aria-label="فیلتر وضعیت دسته‌بندی"
        className="rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-600 outline-none focus:border-[#78936e]"
      >
        <option value="all">همه وضعیت‌ها</option>
        <option value="active">فعال</option>
        <option value="inactive">غیرفعال</option>
      </select>
    </div>
  );
}
