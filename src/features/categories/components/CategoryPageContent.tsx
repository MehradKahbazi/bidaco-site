"use client";

import { useMemo, useState } from "react";
import { SlidersHorizontal, X } from "lucide-react";

import CategoryFilters, { type CategoryFilterState } from "./CategoryFilters";
import CategorySort from "./CategorySort";
import CategoryPageHeader from "./CategoryPageHeader";
import CategoryProductCard from "./CategoryProductCard";

import type { CategoryPageData } from "@/features/categories/data/category-data";

type CategoryPageContentProps = {
  category: CategoryPageData;
};

const initialFilters: CategoryFilterState = {
  inStockOnly: false,
  minPrice: 0,
  maxPrice: 2000000,
  size: "all",
  grammage: "all",
};

export default function CategoryPageContent({
  category,
}: CategoryPageContentProps) {
  const [filters, setFilters] = useState<CategoryFilterState>(initialFilters);
  const [sort, setSort] = useState("popular");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const products = category.products.filter((product) => {
      if (filters.inStockOnly && !product.available) return false;
      if (product.price < filters.minPrice) return false;
      if (product.price > filters.maxPrice) return false;

      if (filters.size !== "all" && product.size !== filters.size) {
        return false;
      }

      if (
        filters.grammage !== "all" &&
        product.grammage !== Number(filters.grammage)
      ) {
        return false;
      }

      return true;
    });

    switch (sort) {
      case "price-asc":
        return products.sort((a, b) => a.price - b.price);
      case "price-desc":
        return products.sort((a, b) => b.price - a.price);
      case "newest":
        return products.reverse();
      default:
        return products;
    }
  }, [category.products, filters, sort]);

  return (
    <main dir="rtl" className="min-h-screen bg-[#fffefb] pb-10">
      <div className="mx-auto max-w-[1170px] px-4 py-5 sm:px-6 sm:py-8">
        <CategoryPageHeader
          title={category.title}
          description={category.description}
          image={category.image}
          productCount={filteredProducts.length}
        />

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

          <CategorySort value={sort} onChange={setSort} />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-5">
              <CategoryFilters filters={filters} onChange={setFilters} />
            </div>
          </aside>

          <section id="products" className="min-w-0">
            <div className="mb-4 hidden items-center justify-between gap-3 lg:flex">
              <p className="text-sm text-[#777970]">
                نمایش{" "}
                {new Intl.NumberFormat("fa-IR").format(filteredProducts.length)}{" "}
                محصول
              </p>

              <CategorySort value={sort} onChange={setSort} />
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
                {filteredProducts.map((product) => (
                  <CategoryProductCard key={product.id} product={product} />
                ))}
              </div>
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
                  onClick={() => setFilters(initialFilters)}
                  className="mt-4 rounded-xl bg-[#123f35] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548]"
                >
                  پاک کردن فیلترها
                </button>
              </div>
            )}
          </section>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <div
        className={`fixed inset-0 z-[100] transition-[visibility] duration-300 lg:hidden ${
          isFilterOpen ? "visible" : "invisible delay-300"
        }`}
        aria-hidden={!isFilterOpen}
      >
        {/* Backdrop */}
        <button
          type="button"
          aria-label="بستن فیلترها"
          tabIndex={isFilterOpen ? 0 : -1}
          onClick={() => setIsFilterOpen(false)}
          className={`absolute inset-0 h-full w-full bg-black/40 transition-opacity duration-300 ease-in-out ${
            isFilterOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Drawer */}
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
              filters={filters}
              onChange={setFilters}
              onClose={() => setIsFilterOpen(false)}
            />
          </div>
        </section>
      </div>
    </main>
  );
}
