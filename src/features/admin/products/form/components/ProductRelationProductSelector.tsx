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
  excludeProductId: number;
  disabled?: boolean;
}

/**
 * Searchable selector for choosing an active target product.
 *
 * The current source product is excluded from search results.
 *
 * @param props - Selected product, source product identifier and handlers.
 * @returns Searchable product selector.
 */
export default function ProductRelationProductSelector({
  value,
  onChange,
  excludeProductId,
  disabled = false,
}: ProductRelationProductSelectorProps) {
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState<AdminProduct[]>([]);
  const [resultsQuery, setResultsQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [errorQuery, setErrorQuery] = useState("");

  const normalizedSearch = search.trim();
  const canSearch = normalizedSearch.length >= 2;

  /**
   * Searches active products and excludes the current source product.
   *
   * The request is debounced to avoid unnecessary API calls.
   */
  useEffect(() => {
    if (!canSearch) {
      return;
    }

    let cancelled = false;

    const timeout = window.setTimeout(async () => {
      setIsLoading(true);
      setError("");
      setErrorQuery("");
      setProducts([]);
      setResultsQuery("");

      try {
        const query = new URLSearchParams({
          page: "1",
          limit: "10",
          search: normalizedSearch,
          status: "ACTIVE",
        });

        const response = await clientApi<
          AdminProductsApiResponse<AdminProductsPageData>
        >(`/admin/products?${query.toString()}`);

        if (cancelled) {
          return;
        }

        const matchingProducts = (response.data.items ?? []).filter(
          (product) =>
            product.id !== excludeProductId && product.status === "ACTIVE",
        );

        setProducts(matchingProducts);
        setResultsQuery(normalizedSearch);
      } catch (requestError) {
        if (cancelled) {
          return;
        }

        setProducts([]);
        setResultsQuery("");
        setError(
          requestError instanceof Error
            ? requestError.message
            : "جستجوی محصولات با خطا مواجه شد",
        );
        setErrorQuery(normalizedSearch);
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
  }, [normalizedSearch, canSearch, excludeProductId]);

  /**
   * Selects a product and clears the search input.
   *
   * @param product - Active product selected by the user.
   */
  const handleSelect = (product: AdminProduct) => {
    if (product.id === excludeProductId || product.status !== "ACTIVE") {
      return;
    }

    onChange(product);
    setSearch("");
    setProducts([]);
    setResultsQuery("");
    setError("");
    setErrorQuery("");
  };

  /**
   * Clears the currently selected product.
   */
  const handleClear = () => {
    onChange(null);
    setSearch("");
    setProducts([]);
    setResultsQuery("");
    setError("");
    setErrorQuery("");
  };

  const hasCurrentResults = resultsQuery === normalizedSearch;
  const hasCurrentError = errorQuery === normalizedSearch;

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

          {canSearch && hasCurrentError && (
            <p role="alert" className="text-xs text-red-600">
              {error}
            </p>
          )}

          {canSearch &&
            !isLoading &&
            !hasCurrentError &&
            hasCurrentResults &&
            products.length === 0 && (
              <p className="text-xs text-gray-500">
                محصول فعال دیگری با این عبارت پیدا نشد.
              </p>
            )}

          {canSearch && hasCurrentResults && products.length > 0 && (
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
