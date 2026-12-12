"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search } from "lucide-react";

import { clientApi } from "@/lib/api/client";

import type {
  AdminProductsApiResponse,
  AdminProductsPageData,
  AdminProduct,
} from "@/features/admin/products/types/product.types";

type ProductAssignmentPickerProps = {
  selectedIds: number[];
  initialProducts: Array<{
    productId: number;
    product?: {
      id: number;
      name: string;
    };
  }>;
  onChange: (ids: number[]) => void;
};

const PAGE_SIZE = 100;

/**
 * Searches administrative products and manages coupon product assignments.
 *
 * @param props - Selected product identifiers and change handler.
 * @returns Product assignment selector.
 */
export default function ProductAssignmentPicker({
  selectedIds,
  initialProducts,
  onChange,
}: ProductAssignmentPickerProps) {
  const [search, setSearch] = useState("");

  const productsQuery = useQuery({
    queryKey: ["admin", "discounts", "product-options", search],
    queryFn: async () => {
      const query = new URLSearchParams({
        page: "1",
        limit: String(PAGE_SIZE),
      });

      if (search.trim()) {
        query.set("search", search.trim());
      }

      const response = await clientApi<
        AdminProductsApiResponse<AdminProductsPageData>
      >(`/admin/products?${query.toString()}`);

      return response.data.items;
    },
  });

  const products = productsQuery.data ?? [];

  const initialProductMap = new Map(
    initialProducts.map((item) => [
      item.productId,
      item.product?.name ?? `محصول شماره ${item.productId}`,
    ]),
  );

  /**
   * Toggles one product assignment.
   *
   * @param productId - Product identifier.
   */
  const toggleProduct = (productId: number) => {
    onChange(
      selectedIds.includes(productId)
        ? selectedIds.filter((id) => id !== productId)
        : [...selectedIds, productId],
    );
  };

  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-[#123f35]">محصولات مشمول تخفیف</h3>
          <p className="mt-1 text-xs text-gray-400">
            در صورت انتخاب محصول، تخفیف فقط روی محصولات انتخاب‌شده اعمال می‌شود.
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-[#edf4e9] px-3 py-1 text-xs text-[#123f35]">
          {selectedIds.length.toLocaleString("fa-IR")} انتخاب
        </span>
      </div>

      <div className="relative">
        <Search
          size={17}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="جستجوی نام محصول یا شناسه..."
          className="w-full rounded-xl border border-[#eae9e3] py-3 pr-10 pl-3 text-sm outline-none focus:border-[#78936e]"
        />
      </div>

      {selectedIds.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {selectedIds.map((id) => {
            const name =
              products.find((product) => product.id === id)?.name ??
              initialProductMap.get(id) ??
              `محصول ${id}`;

            return (
              <button
                key={id}
                type="button"
                onClick={() => toggleProduct(id)}
                className="rounded-full bg-[#edf4e9] px-3 py-1.5 text-xs text-[#123f35]"
                title="حذف انتخاب"
              >
                {name} ×
              </button>
            );
          })}
        </div>
      )}

      <div className="mt-4 max-h-64 space-y-1 overflow-y-auto rounded-xl border border-[#f0efe9] p-2">
        {productsQuery.isLoading && (
          <p className="py-6 text-center text-xs text-gray-400">
            در حال دریافت محصولات...
          </p>
        )}

        {productsQuery.isError && (
          <div className="py-6 text-center text-xs text-red-600">
            دریافت محصولات با خطا مواجه شد.
            <button
              type="button"
              onClick={() => void productsQuery.refetch()}
              className="mr-2 underline"
            >
              تلاش مجدد
            </button>
          </div>
        )}

        {!productsQuery.isLoading &&
          !productsQuery.isError &&
          products.length === 0 && (
            <p className="py-6 text-center text-xs text-gray-400">
              محصولی پیدا نشد.
            </p>
          )}

        {products.map((product: AdminProduct) => (
          <label
            key={product.id}
            className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-[#f7f7f3]"
          >
            <input
              type="checkbox"
              checked={selectedIds.includes(product.id)}
              onChange={() => toggleProduct(product.id)}
              className="h-4 w-4 accent-[#123f35]"
            />

            <span className="min-w-0 flex-1 truncate text-sm text-gray-700">
              {product.name}
            </span>

            <span className="shrink-0 text-[11px] text-gray-400">
              #{product.id.toLocaleString("fa-IR")}
            </span>
          </label>
        ))}
      </div>

      <p className="mt-3 text-xs leading-6 text-gray-400">
        برای جستجوی محصولات بیشتر از جستجو استفاده کن. هر بار حداکثر ۱۰۰ نتیجه
        دریافت می‌شود.
      </p>
    </section>
  );
}
