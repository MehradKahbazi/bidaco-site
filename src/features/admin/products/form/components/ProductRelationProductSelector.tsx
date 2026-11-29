"use client";

import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";

import { clientApi } from "@/lib/api/client";

import type {
  AdminProduct,
  AdminProductsApiResponse,
  AdminProductsPageData,
} from "../../types/product.types";

interface ProductRelationProductSelectorProps {
  value: AdminProduct | null;
  onChange: (product: AdminProduct | null) => void;
  disabled?: boolean;
}

/**
 * Searchable product selector for product relations.
 *
 * @param props - Selected product and change handler.
 * @returns Searchable product selector.
 */
export default function ProductRelationProductSelector({
  value,
  onChange,
  disabled = false,
}: ProductRelationProductSelectorProps) {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const normalizedSearch = search.trim();
  const canSearch = normalizedSearch.length >= 2;

  /**
   * Fetches matching products with a short debounce.
   */
  useEffect(() => {
    if (!canSearch) {
      return;
    }

    let cancelled = false;

    const timeout = window.setTimeout(async () => {
      setIsLoading(true);
      setError("");
      setProducts([]);

      try {
        const query = new URLSearchParams({
          page: "1",
          limit: "10",
          search: normalizedSearch,
        });

        const response = await clientApi<
          AdminProductsApiResponse<AdminProductsPageData>
        >(`/admin/products?${query.toString()}`);

        if (!cancelled) {
          setProducts(response.data.items ?? []);
        }
      } catch (requestError) {
        if (!cancelled) {
          setProducts([]);
          setError(
            requestError instanceof Error
              ? requestError.message
              : "جستجوی محصولات با خطا مواجه شد",
          );
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }, 300);

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
    };
  }, [normalizedSearch, canSearch]);

  /**
   * Selects a product and clears the search results.
   *
   * @param product - Product selected by the user.
   */
  const handleSelect = (product: AdminProduct) => {
    onChange(product);
    setSearch("");
    setProducts([]);
    setError("");
  };

  /**
   * Clears the currently selected product.
   */
  const handleClear = () => {
    onChange(null);
    setSearch("");
    setProducts([]);
    setError("");
  };

  return (
    <div className="space-y-2">
      {value ? (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#dce7dc] bg-[#f5f8f3] p-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[#123f35]">
              {value.name}
            </p>

            <p className="mt-1 text-xs text-gray-500">
              شناسه: {value.id} · {value.slug}
            </p>
          </div>

          <button
            type="button"
            disabled={disabled}
            onClick={handleClear}
            className="shrink-0 rounded-lg p-2 text-gray-500 transition hover:bg-white hover:text-red-600 disabled:opacity-50"
            aria-label="حذف محصول انتخاب‌شده"
          >
            <X size={17} />
          </button>
        </div>
      ) : (
        <>
          <div className="relative">
            <Search
              size={17}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="search"
              value={search}
              disabled={disabled}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="جستجو با نام محصول یا SKU..."
              className="h-11 w-full rounded-xl border border-[#eae9e3] bg-white pr-10 pl-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#78936e] disabled:opacity-50"
            />
          </div>

          {normalizedSearch.length > 0 && !canSearch && (
            <p className="text-xs text-gray-500">
              برای جستجو حداقل دو حرف وارد کن.
            </p>
          )}

          {canSearch && isLoading && (
            <p className="text-xs text-gray-500">در حال جستجوی محصولات...</p>
          )}

          {canSearch && error && (
            <p className="text-xs text-red-600">{error}</p>
          )}

          {canSearch && !isLoading && !error && products.length === 0 && (
            <p className="text-xs text-gray-500">
              محصولی با این عبارت پیدا نشد.
            </p>
          )}

          {canSearch && products.length > 0 && (
            <div className="max-h-56 overflow-y-auto rounded-xl border border-[#eae9e3] bg-white">
              {products.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  disabled={disabled}
                  onClick={() => handleSelect(product)}
                  className="flex w-full items-center justify-between gap-3 border-b border-[#f1f0eb] px-3 py-3 text-right last:border-b-0 hover:bg-[#f7f8f4] disabled:opacity-50"
                >
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium text-[#123f35]">
                      {product.name}
                    </span>

                    <span className="mt-1 block text-xs text-gray-500">
                      شناسه: {product.id}
                    </span>
                  </span>

                  <span className="shrink-0 text-xs text-[#78936e]">
                    انتخاب
                  </span>
                </button>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
