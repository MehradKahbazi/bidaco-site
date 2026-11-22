import { Search } from "lucide-react";

import {
  ATTRIBUTE_STATUS_FILTER_OPTIONS,
  ATTRIBUTE_TYPE_FILTER_OPTIONS,
} from "./attributes-table.constants";

import type {
  AttributeStatusFilter,
  AttributeTypeFilter,
} from "./attributes-table.types";

/**
 * Props accepted by the attribute filters component.
 */
type AttributeFiltersProps = {
  /** Current search query. */
  search: string;
  /** Currently selected type filter. */
  typeFilter: AttributeTypeFilter;
  /** Currently selected status filter. */
  statusFilter: AttributeStatusFilter;
  /** Handles changes to the search query. */
  onSearchChange: (value: string) => void;
  /** Handles changes to the type filter. */
  onTypeFilterChange: (value: AttributeTypeFilter) => void;
  /** Handles changes to the status filter. */
  onStatusFilterChange: (value: AttributeStatusFilter) => void;
};

/**
 * Renders search and filtering controls for the attributes collection.
 *
 * @param props - Current filter values and their change handlers.
 * @returns The attributes filter section.
 */
export default function AttributeFilters({
  search,
  typeFilter,
  statusFilter,
  onSearchChange,
  onTypeFilterChange,
  onStatusFilterChange,
}: AttributeFiltersProps) {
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
          placeholder="جست‌وجوی نام، شناسه یا کلید..."
          className="w-full rounded-xl border border-[#eae9e3] py-3 pl-4 pr-10 text-sm outline-none focus:border-[#78936e]"
        />
      </div>

      <select
        value={typeFilter}
        onChange={(event) =>
          onTypeFilterChange(event.target.value as AttributeTypeFilter)
        }
        className="rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-600 outline-none focus:border-[#78936e]"
      >
        {ATTRIBUTE_TYPE_FILTER_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <select
        value={statusFilter}
        onChange={(event) =>
          onStatusFilterChange(event.target.value as AttributeStatusFilter)
        }
        className="rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-600 outline-none focus:border-[#78936e]"
      >
        {ATTRIBUTE_STATUS_FILTER_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
