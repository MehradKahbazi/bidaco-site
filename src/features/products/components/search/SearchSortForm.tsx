import type { ProductSearchSort } from "../../api/product-search.api";

/**
 * Properties for the product sorting form.
 */
interface SearchSortFormProps {
  /** Current search phrase. */
  query: string;
  /** Currently selected sorting option. */
  sort: ProductSearchSort;
  /** Active minimum price filter. */
  minPrice?: number;
  /** Active maximum price filter. */
  maxPrice?: number;
  /** Whether the stock filter is enabled. */
  inStock: boolean;
}

/**
 * Renders the search result sorting form.
 *
 * @param props - Sorting form properties.
 * @returns Sorting selector and submit button.
 */
export default function SearchSortForm({
  query,
  sort,
  minPrice,
  maxPrice,
  inStock,
}: SearchSortFormProps) {
  return (
    <form action="/search" method="GET" className="flex gap-2">
      <input type="hidden" name="q" value={query} />

      {minPrice !== undefined && (
        <input type="hidden" name="minPrice" value={minPrice} />
      )}

      {maxPrice !== undefined && (
        <input type="hidden" name="maxPrice" value={maxPrice} />
      )}

      {inStock && <input type="hidden" name="inStock" value="true" />}

      <select
        name="sort"
        defaultValue={sort}
        className="h-10 rounded-lg border border-[#eae9e3] bg-white px-3 text-xs text-[#123f35] outline-none"
      >
        <option value="popular">محبوب‌ترین</option>
        <option value="newest">جدیدترین</option>
        <option value="rating">بالاترین امتیاز</option>
        <option value="price-asc">ارزان‌ترین</option>
        <option value="price-desc">گران‌ترین</option>
      </select>

      <button
        type="submit"
        className="rounded-lg bg-[#edf4e9] px-3 py-2 text-xs font-bold text-[#123f35]"
      >
        اعمال
      </button>
    </form>
  );
}
