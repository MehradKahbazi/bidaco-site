"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import Link from "next/link";

import CategoryFilters, { type CategoryFilterState } from "./CategoryFilters";
import CategorySort from "./CategorySort";
import CategoryPageHeader from "./CategoryPageHeader";
import CategoryProductCard from "./CategoryProductCard";
import CategoryListingCard from "./CategoryListingCard";

import type {
  CategoryPageContentProps,
  CategoryPageProduct,
} from "../types/category-page.types";
import type { ProductSortOrder } from "@/features/products/api/products.api";

export type { CategoryPageProduct };

/**
 * Displays category information, subcategories, and server-filtered products.
 *
 * @param props - Category page data prepared by the server.
 * @returns Interactive category listing.
 */
export default function CategoryPageContent({
  category,
  products,
  totalProducts,
  totalPages,
  filters,
  productsError = false,
}: CategoryPageContentProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filterState: CategoryFilterState = {
    inStockOnly: filters.inStock,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
  };

  /**
   * Updates category query parameters and requests a server-rendered page.
   *
   * @param updates - Query parameters to update.
   * @param resetPage - Whether to return to the first page.
   */
  const updateQuery = (
    updates: Record<string, string | undefined>,
    resetPage = true,
  ) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, value]) => {
      if (value === undefined || value === "") {
        params.delete(key);
      } else {
        params.set(key, value);
      }
    });

    if (resetPage) {
      params.delete("page");
    }

    const query = params.toString();

    router.replace(query ? `${pathname}?${query}` : pathname, {
      scroll: false,
    });
  };

  /**
   * Applies price and inventory filters through the backend API.
   *
   * @param nextFilters - Updated filter values.
   */
  const handleFiltersChange = (nextFilters: CategoryFilterState) => {
    updateQuery({
      minPrice:
        nextFilters.minPrice !== undefined
          ? String(nextFilters.minPrice)
          : undefined,
      maxPrice:
        nextFilters.maxPrice !== undefined
          ? String(nextFilters.maxPrice)
          : undefined,
      inStock: nextFilters.inStockOnly ? "true" : undefined,
    });
  };

  /**
   * Applies a supported backend sorting option.
   *
   * @param sort - Selected sorting order.
   */
  const handleSortChange = (sort: ProductSortOrder) => {
    updateQuery({ sort });
  };

  return (
    <main dir="rtl" className="min-h-screen bg-[#fffefb] pb-10">
      <div className="mx-auto max-w-[1170px] px-4 py-5 sm:px-6 sm:py-8">
        <CategoryPageHeader
          title={category.title}
          description={category.description}
          image={category.image}
          productCount={totalProducts}
          parent={category.parent}
        />

        {category.children.length > 0 && (
          <section className="mt-8">
            <h2 className="text-lg font-bold text-[#123f35]">
              زیر دسته‌بندی‌ها
            </h2>

            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {category.children.map((child) => (
                <CategoryListingCard
                  key={child.id}
                  category={child}
                  imageSource={child.imageUrl}
                />
              ))}
            </div>
          </section>
        )}

        <div className="mt-7 flex items-center justify-between gap-3 lg:hidden">
          <button
            type="button"
            onClick={() => setIsFilterOpen(true)}
            aria-expanded={isFilterOpen}
            aria-controls="category-filter-panel"
            className="flex min-h-10 items-center gap-2 rounded-xl border border-[#eae9e3] bg-white px-3 text-sm font-medium text-[#123f35] transition-colors hover:bg-[#edf4e9]"
          >
            <SlidersHorizontal size={16} />
            فیلترها
          </button>

          <CategorySort value={filters.sort} onChange={handleSortChange} />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-5">
              <CategoryFilters
                filters={filterState}
                onChange={handleFiltersChange}
              />
            </div>
          </aside>

          <section id="products" className="min-w-0">
            <div className="mb-4 hidden items-center justify-between gap-3 lg:flex">
              <p className="text-sm text-[#777970]">
                نمایش {products.length.toLocaleString("fa-IR")} محصول از{" "}
                {totalProducts.toLocaleString("fa-IR")}
              </p>

              <CategorySort value={filters.sort} onChange={handleSortChange} />
            </div>

            {productsError ? (
              <div className="rounded-2xl border border-dashed border-[#d9ded4] bg-[#f8f8f4] px-5 py-14 text-center">
                <p className="font-semibold text-[#303b32]">
                  دریافت محصولات با مشکل مواجه شد
                </p>
                <p className="mt-2 text-sm text-[#777970]">
                  لطفاً کمی بعد دوباره تلاش کنید.
                </p>
              </div>
            ) : products.length > 0 ? (
              <>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
                  {products.map((product) => (
                    <CategoryProductCard key={product.id} product={product} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <nav
                    aria-label="صفحه‌بندی محصولات"
                    className="mt-10 flex flex-wrap items-center justify-center gap-2"
                  >
                    {filters.page > 1 && (
                      <Link
                        href={buildCategoryPageUrl(
                          pathname,
                          searchParams.toString(),
                          filters.page - 1,
                        )}
                        scroll={false}
                        className="rounded-lg border border-[#eae9e3] bg-white px-4 py-2 text-sm text-[#123f35] transition hover:bg-[#edf4e9]"
                      >
                        قبلی
                      </Link>
                    )}

                    <span className="px-3 text-sm text-[#858d87]">
                      صفحه {filters.page.toLocaleString("fa-IR")} از{" "}
                      {totalPages.toLocaleString("fa-IR")}
                    </span>

                    {filters.page < totalPages && (
                      <Link
                        href={buildCategoryPageUrl(
                          pathname,
                          searchParams.toString(),
                          filters.page + 1,
                        )}
                        scroll={false}
                        className="rounded-lg border border-[#eae9e3] bg-white px-4 py-2 text-sm text-[#123f35] transition hover:bg-[#edf4e9]"
                      >
                        بعدی
                      </Link>
                    )}
                  </nav>
                )}
              </>
            ) : (
              <div className="rounded-2xl border border-dashed border-[#d9ded4] bg-[#f8f8f4] px-5 py-14 text-center">
                <p className="font-semibold text-[#303b32]">
                  محصولی با این فیلترها پیدا نشد
                </p>
                <p className="mt-2 text-sm text-[#777970]">
                  فیلترها را تغییر بده یا دوباره همه محصولات را نمایش بده.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    router.replace(pathname, { scroll: false });
                  }}
                  className="mt-4 rounded-xl bg-[#123f35] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548]"
                >
                  پاک کردن فیلترها
                </button>
              </div>
            )}
          </section>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-[100] transition-[visibility] duration-300 lg:hidden ${
          isFilterOpen ? "visible" : "invisible delay-300"
        }`}
        aria-hidden={!isFilterOpen}
      >
        <button
          type="button"
          aria-label="بستن فیلترها"
          tabIndex={isFilterOpen ? 0 : -1}
          onClick={() => setIsFilterOpen(false)}
          className={`absolute inset-0 h-full w-full bg-black/40 transition-opacity duration-300 ease-in-out ${
            isFilterOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <section
          id="category-filter-panel"
          role="dialog"
          aria-modal="true"
          aria-label="فیلتر محصولات"
          inert={!isFilterOpen}
          className={`absolute inset-y-0 right-0 flex w-[min(88%,380px)] flex-col bg-[#fffefb] p-4 shadow-2xl transition-transform duration-300 ease-in-out ${
            isFilterOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#123f35]">فیلتر محصولات</h2>

            <button
              type="button"
              onClick={() => setIsFilterOpen(false)}
              aria-label="بستن"
              className="flex h-10 w-10 items-center justify-center rounded-xl transition-colors hover:bg-[#edf4e9]"
            >
              <X size={20} />
            </button>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            <CategoryFilters
              filters={filterState}
              onChange={handleFiltersChange}
              onClose={() => setIsFilterOpen(false)}
            />
          </div>
        </section>
      </div>
    </main>
  );
}

/**
 * Builds a category pagination URL while preserving active filters.
 *
 * @param pathname - Current category route.
 * @param currentQuery - Existing URL query string.
 * @param page - Requested page number.
 * @returns Updated category URL.
 */
function buildCategoryPageUrl(
  pathname: string,
  currentQuery: string,
  page: number,
): string {
  const params = new URLSearchParams(currentQuery);
  params.set("page", String(page));

  return `${pathname}?${params.toString()}`;
}
