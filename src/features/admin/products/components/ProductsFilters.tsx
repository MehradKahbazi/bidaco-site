"use client";

import { Filter, Search } from "lucide-react";

import ProductFilterSelect from "./ProductFilterSelect";

import type { AdminProductStatus } from "../types/product.types";

interface ProductsFiltersProps {
  searchInput: string;
  status: "all" | AdminProductStatus;
  featured: "all" | "true" | "false";
  hasActiveVariant: "all" | "true" | "false";
  total: number;
  hasFilters: boolean;
  onSearchInputChange: (value: string) => void;
  onSearch: () => void;
  onStatusChange: (value: string) => void;
  onFeaturedChange: (value: string) => void;
  onHasActiveVariantChange: (value: string) => void;
  onReset: () => void;
}

/**
 * Renders product search and backend listing filters.
 *
 * Search input submission and filter changes are delegated to the parent.
 *
 * @param props - Search, status, featured, and variant filter state.
 * @returns Product filters section.
 */
export default function ProductsFilters({
  searchInput,
  status,
  featured,
  hasActiveVariant,
  total,
  hasFilters,
  onSearchInputChange,
  onSearch,
  onStatusChange,
  onFeaturedChange,
  onHasActiveVariantChange,
  onReset,
}: ProductsFiltersProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
      <div className="mb-4 flex items-center gap-2">
        <Filter size={18} className="text-[#78936e]" />

        <h2 className="text-sm font-bold text-[#123f35]">
          جستجو و فیلتر محصولات
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSearch();
          }}
          className="flex min-w-0 gap-2 sm:col-span-2"
        >
          <div className="relative min-w-0 flex-1">
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              value={searchInput}
              onChange={(event) => onSearchInputChange(event.target.value)}
              placeholder="نام، شناسه، Slug یا SKU..."
              className="h-11 w-full rounded-xl border border-[#eae9e3] bg-white pr-10 pl-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#78936e]"
            />
          </div>

          <button
            type="submit"
            className="min-h-11 shrink-0 rounded-xl bg-[#123f35] px-4 text-sm font-semibold text-white transition hover:bg-[#1c5144]"
          >
            جستجو
          </button>
        </form>

        <ProductFilterSelect
          value={status}
          onChange={onStatusChange}
          options={[
            { label: "همه وضعیت‌ها", value: "all" },
            { label: "فعال", value: "ACTIVE" },
            { label: "پیش‌نویس", value: "DRAFT" },
            { label: "غیرفعال", value: "INACTIVE" },
          ]}
        />

        <ProductFilterSelect
          value={featured}
          onChange={onFeaturedChange}
          options={[
            { label: "همه محصولات", value: "all" },
            { label: "محصولات ویژه", value: "true" },
            { label: "غیر ویژه", value: "false" },
          ]}
        />

        <ProductFilterSelect
          value={hasActiveVariant}
          onChange={onHasActiveVariantChange}
          options={[
            { label: "همه متغیرها", value: "all" },
            { label: "دارای متغیر فعال", value: "true" },
            { label: "بدون متغیر فعال", value: "false" },
          ]}
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-gray-500">
          {total.toLocaleString("fa-IR")} محصول در مجموع
        </p>

        {hasFilters && (
          <button
            type="button"
            onClick={onReset}
            className="text-xs font-semibold text-[#456b50] hover:text-[#123f35]"
          >
            پاک کردن فیلترها
          </button>
        )}
      </div>
    </section>
  );
}
