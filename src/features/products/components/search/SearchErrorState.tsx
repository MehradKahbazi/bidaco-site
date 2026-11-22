import Link from "next/link";

import type { ProductSearchSort } from "../../api/product-search.api";
import { buildProductSearchUrl } from "../../utils/product-search.utils";

/**
 * Properties for the search API error state.
 */
interface SearchErrorStateProps {
  /** Current search phrase. */
  query: string;
  /** Active sorting option. */
  sort: ProductSearchSort;
  /** Requested page number. */
  page: number;
  /** Active minimum price filter. */
  minPrice?: number;
  /** Active maximum price filter. */
  maxPrice?: number;
  /** Whether the stock filter is enabled. */
  inStock: boolean;
}

/**
 * Renders an error state when the search API request fails.
 *
 * @param props - Search state properties.
 * @returns Error message and retry link.
 */
export default function SearchErrorState({
  query,
  sort,
  page,
  minPrice,
  maxPrice,
  inStock,
}: SearchErrorStateProps) {
  const retryUrl = buildProductSearchUrl({
    query,
    sort,
    page,
    minPrice,
    maxPrice,
    inStock,
  });

  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#dfe5dc] bg-white px-5 text-center">
      <div className="mb-4 grid size-16 place-items-center rounded-full bg-[#edf4e9]">
        <span className="text-2xl text-[#78936e]">!</span>
      </div>

      <h2 className="text-lg font-bold text-[#123f35]">
        دریافت نتایج با مشکل مواجه شد
      </h2>

      <p className="mt-2 max-w-sm text-sm leading-7 text-[#858d87]">
        در حال حاضر امکان دریافت محصولات وجود نداره. لطفاً کمی بعد دوباره تلاش
        کن.
      </p>

      <Link
        href={retryUrl}
        className="mt-6 rounded-xl bg-[#123f35] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1b5b45]"
      >
        تلاش مجدد
      </Link>
    </div>
  );
}
