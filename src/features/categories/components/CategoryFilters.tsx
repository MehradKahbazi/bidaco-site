"use client";

import { useState } from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";

/**
 * Filters currently supported by the category listing interface.
 */
export type CategoryFilterState = {
  /** Restrict visible products to items with available inventory. */
  inStockOnly: boolean;

  /** Minimum product price in the current currency unit. */
  minPrice: number;

  /** Maximum product price in the current currency unit. */
  maxPrice: number;
};

type CategoryFiltersProps = {
  /** Current filter values. */
  filters: CategoryFilterState;

  /** Callback invoked whenever a filter changes. */
  onChange: (filters: CategoryFilterState) => void;

  /** Optional callback used to close the mobile filter drawer. */
  onClose?: () => void;
};

/**
 * Default values used when the category filters are reset.
 */
const initialFilters: CategoryFilterState = {
  inStockOnly: false,
  minPrice: 0,
  maxPrice: 2000000,
};

/**
 * Renders the category price and availability filters.
 *
 * @param props - Filter component properties.
 * @returns Category filter controls.
 */
export default function CategoryFilters({
  filters,
  onChange,
  onClose,
}: CategoryFiltersProps) {
  const [minInput, setMinInput] = useState(String(filters.minPrice));

  const [maxInput, setMaxInput] = useState(String(filters.maxPrice));

  /**
   * Restores the default filter values.
   */
  const resetFilters = () => {
    setMinInput(String(initialFilters.minPrice));
    setMaxInput(String(initialFilters.maxPrice));

    onChange(initialFilters);
  };

  return (
    <aside className="space-y-6 rounded-2xl border border-[#eae9e3] bg-white p-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <SlidersHorizontal size={18} className="text-[#123f35]" />

          <h2 className="font-bold text-[#183c32]">فیلتر محصولات</h2>
        </div>

        <button
          type="button"
          onClick={resetFilters}
          className="flex items-center gap-1 text-xs text-[#777970] hover:text-[#123f35]"
        >
          <RotateCcw size={13} />
          پاک کردن
        </button>
      </div>

      <div>
        <h3 className="mb-3 text-sm font-semibold">محدوده قیمت (تومان)</h3>

        <div className="grid grid-cols-2 gap-2">
          <label className="text-xs text-[#777970]">
            از
            <input
              type="number"
              min={0}
              value={minInput}
              onChange={(event) => {
                const value = event.target.value;

                setMinInput(value);

                onChange({
                  ...filters,
                  minPrice: Math.max(0, Number(value) || 0),
                });
              }}
              className="mt-1 w-full rounded-lg border border-[#eae9e3] px-2 py-2 text-sm text-[#303b32] outline-none focus:border-[#123f35]"
            />
          </label>

          <label className="text-xs text-[#777970]">
            تا
            <input
              type="number"
              min={0}
              value={maxInput}
              onChange={(event) => {
                const value = event.target.value;

                setMaxInput(value);

                onChange({
                  ...filters,
                  maxPrice: Math.max(0, Number(value) || 0),
                });
              }}
              className="mt-1 w-full rounded-lg border border-[#eae9e3] px-2 py-2 text-sm text-[#303b32] outline-none focus:border-[#123f35]"
            />
          </label>
        </div>
      </div>

      <div className="h-px bg-[#eae9e3]" />

      <label className="flex cursor-pointer items-center gap-2 text-sm text-[#303b32]">
        <input
          type="checkbox"
          checked={filters.inStockOnly}
          onChange={(event) =>
            onChange({
              ...filters,
              inStockOnly: event.target.checked,
            })
          }
          className="h-4 w-4 accent-[#123f35]"
        />
        فقط کالاهای موجود
      </label>

      {onClose && (
        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-xl bg-[#123f35] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5949] lg:hidden"
        >
          نمایش محصولات
        </button>
      )}
    </aside>
  );
}
