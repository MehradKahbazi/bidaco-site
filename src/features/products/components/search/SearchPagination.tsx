import Link from "next/link";

import type { ProductSearchSort } from "../../api/product-search.api";
import { buildProductSearchUrl } from "../../utils/product-search.utils";

/**
 * Properties for search result pagination.
 */
interface SearchPaginationProps {
  /** Current search phrase. */
  query: string;
  /** Active sorting option. */
  sort: ProductSearchSort;
  /** Current page number. */
  currentPage: number;
  /** Total number of pages. */
  totalPages: number;
  /** Active minimum price filter. */
  minPrice?: number;
  /** Active maximum price filter. */
  maxPrice?: number;
  /** Whether the stock filter is enabled. */
  inStock: boolean;
}

/**
 * Renders previous and next links for search results.
 *
 * @param props - Pagination properties.
 * @returns Pagination navigation or null when only one page exists.
 */
export default function SearchPagination({
  query,
  sort,
  currentPage,
  totalPages,
  minPrice,
  maxPrice,
  inStock,
}: SearchPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const previousUrl = buildProductSearchUrl({
    query,
    sort,
    page: currentPage - 1,
    minPrice,
    maxPrice,
    inStock,
  });

  const nextUrl = buildProductSearchUrl({
    query,
    sort,
    page: currentPage + 1,
    minPrice,
    maxPrice,
    inStock,
  });

  return (
    <nav
      aria-label="صفحه‌بندی نتایج جستجو"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      {currentPage > 1 && (
        <Link
          href={previousUrl}
          className="rounded-lg border border-[#eae9e3] bg-white px-4 py-2 text-sm text-[#123f35] transition hover:bg-[#edf4e9]"
        >
          قبلی
        </Link>
      )}

      <span className="px-3 text-sm text-[#858d87]">
        صفحه {currentPage.toLocaleString("fa-IR")} از{" "}
        {totalPages.toLocaleString("fa-IR")}
      </span>

      {currentPage < totalPages && (
        <Link
          href={nextUrl}
          className="rounded-lg border border-[#eae9e3] bg-white px-4 py-2 text-sm text-[#123f35] transition hover:bg-[#edf4e9]"
        >
          بعدی
        </Link>
      )}
    </nav>
  );
}
