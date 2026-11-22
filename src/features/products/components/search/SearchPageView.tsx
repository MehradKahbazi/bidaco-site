import Link from "next/link";
import { ArrowRight } from "lucide-react";

import type { ProductSearchPageData } from "../../services/product-search-page.service";

import SearchQueryForm from "./SearchQueryForm";
import SearchSortForm from "./SearchSortForm";
import SearchFiltersForm from "./SearchFiltersForm";
import SearchResultsGrid from "./SearchResultsGrid";
import SearchPagination from "./SearchPagination";
import SearchEmptyState from "./SearchEmptyState";
import SearchErrorState from "./SearchErrorState";

/**
 * Properties for the search page presentation component.
 */
interface SearchPageViewProps {
  /** Prepared search page data. */
  data: ProductSearchPageData;
}

/**
 * Renders the complete storefront search page.
 *
 * @param props - Prepared search page data.
 * @returns Search page layout and its child components.
 */
export default function SearchPageView({ data }: SearchPageViewProps) {
  const {
    query,
    sort,
    currentPage,
    minPrice,
    maxPrice,
    inStock,
    products,
    total,
    totalPages,
    hasError,
  } = data;

  return (
    <main className="min-h-screen bg-[#fffefb] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-[#78936e] hover:text-[#123f35]"
        >
          <ArrowRight size={16} />
          بازگشت به صفحه اصلی
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-[#123f35] sm:text-3xl">
            نتایج جستجو
          </h1>

          {query ? (
            <p className="mt-3 text-sm text-[#858d87]">
              نتایج جستجو برای «{query}»
              {!hasError && (
                <>
                  <span className="mx-2">•</span>
                  {total.toLocaleString("fa-IR")} محصول پیدا شد
                </>
              )}
            </p>
          ) : (
            <p className="mt-3 text-sm text-[#858d87]">
              محصول موردنظرت رو جستجو کن.
            </p>
          )}
        </div>

        <SearchQueryForm query={query} />

        {query && !hasError && (
          <div className="mb-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-sm text-[#858d87]">محصولات پیدا شده</span>

              <SearchSortForm
                query={query}
                sort={sort}
                minPrice={minPrice}
                maxPrice={maxPrice}
                inStock={inStock}
              />
            </div>

            <SearchFiltersForm
              query={query}
              sort={sort}
              minPrice={minPrice}
              maxPrice={maxPrice}
              inStock={inStock}
            />
          </div>
        )}

        {hasError ? (
          <SearchErrorState
            query={query}
            sort={sort}
            page={currentPage}
            minPrice={minPrice}
            maxPrice={maxPrice}
            inStock={inStock}
          />
        ) : products.length > 0 ? (
          <>
            <SearchResultsGrid products={products} />

            <SearchPagination
              query={query}
              sort={sort}
              currentPage={currentPage}
              totalPages={totalPages}
              minPrice={minPrice}
              maxPrice={maxPrice}
              inStock={inStock}
            />
          </>
        ) : (
          <SearchEmptyState query={query} />
        )}
      </div>
    </main>
  );
}
