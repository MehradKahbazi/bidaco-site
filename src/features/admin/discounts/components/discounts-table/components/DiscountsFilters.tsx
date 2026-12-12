import { Search } from "lucide-react";

import type { CouponStatusFilter } from "../utils/discounts-table.utils";

type DiscountsFiltersProps = {
  search: string;
  status: CouponStatusFilter;
  onSearchChange: (value: string) => void;
  onStatusChange: (value: CouponStatusFilter) => void;
};

const filters: Array<{ value: CouponStatusFilter; label: string }> = [
  { value: "all", label: "همه" },
  { value: "active", label: "فعال" },
  { value: "inactive", label: "غیرفعال" },
  { value: "upcoming", label: "شروع نشده" },
  { value: "expired", label: "منقضی" },
  { value: "exhausted", label: "سقف استفاده تکمیل" },
];

/**
 * Renders coupon search and status filters.
 *
 * @param props - Search and filter values and callbacks.
 * @returns Coupon filters section.
 */
export default function DiscountsFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: DiscountsFiltersProps) {
  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="relative w-full lg:max-w-sm">
        <Search
          size={18}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="جستجو بر اساس کد تخفیف..."
          className="w-full rounded-xl border border-[#eae9e3] py-3 pr-10 pl-3 text-sm outline-none transition focus:border-[#78936e]"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => onStatusChange(filter.value)}
            className={`shrink-0 rounded-lg px-3 py-2 text-xs transition ${
              status === filter.value
                ? "bg-[#123f35] text-white"
                : "bg-[#f7f7f3] text-gray-600 hover:bg-[#edf4e9]"
            }`}
          >
            {filter.label}
          </button>
        ))}
      </div>
    </div>
  );
}
