import { Search } from "lucide-react";

import type { AdminCustomerStatus } from "../../types/admin-customer-api.types";

interface CustomersFiltersProps {
  searchInput: string;
  status: AdminCustomerStatus | undefined;
  isLoading: boolean;
  hasFilters: boolean;
  onSearchInputChange: (value: string) => void;
  onSearch: () => void;
  onStatusChange: (value: AdminCustomerStatus | undefined) => void;
  onReset: () => void;
}

/**
 * Renders customer search and account status filters.
 *
 * @param props - Search and filter state and callbacks.
 * @returns Customer filtering controls.
 */
export default function CustomersFilters({
  searchInput,
  status,
  isLoading,
  hasFilters,
  onSearchInputChange,
  onSearch,
  onStatusChange,
  onReset,
}: CustomersFiltersProps) {
  const filters = [
    { value: undefined, label: "همه" },
    { value: "ACTIVE" as const, label: "فعال" },
    { value: "BLOCKED" as const, label: "مسدود" },
  ];

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <form
        className="flex w-full gap-2 lg:max-w-xl"
        onSubmit={(event) => {
          event.preventDefault();
          onSearch();
        }}
      >
        <div className="relative min-w-0 flex-1">
          <Search
            size={18}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            value={searchInput}
            onChange={(event) => onSearchInputChange(event.target.value)}
            placeholder="نام، موبایل، ایمیل یا شناسه مشتری..."
            className="w-full rounded-xl border border-[#eae9e3] py-3 pr-10 pl-3 text-sm outline-none transition focus:border-[#78936e]"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="shrink-0 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#0d3028] disabled:opacity-50"
        >
          جست‌وجو
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-2">
        {filters.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => onStatusChange(item.value)}
            className={`rounded-lg px-3 py-2 text-xs transition ${
              status === item.value
                ? "bg-[#123f35] text-white"
                : "bg-[#f7f7f3] text-gray-600 hover:bg-[#edf4e9]"
            }`}
          >
            {item.label}
          </button>
        ))}

        {hasFilters && (
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg px-3 py-2 text-xs text-gray-500 transition hover:bg-gray-100"
          >
            پاک کردن فیلترها
          </button>
        )}
      </div>
    </div>
  );
}
