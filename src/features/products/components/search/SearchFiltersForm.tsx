import type { ProductSearchSort } from "../../api/product-search.api";

/**
 * Properties for the search filters form.
 */
interface SearchFiltersFormProps {
  /** Current search phrase. */
  query: string;
  /** Currently selected sorting option. */
  sort: ProductSearchSort;
  /** Current minimum price. */
  minPrice?: number;
  /** Current maximum price. */
  maxPrice?: number;
  /** Whether only available products are requested. */
  inStock: boolean;
}

/**
 * Renders price and stock filters for product search.
 *
 * @param props - Search filter values.
 * @returns Price inputs, stock checkbox, and submit button.
 */
export default function SearchFiltersForm({
  query,
  sort,
  minPrice,
  maxPrice,
  inStock,
}: SearchFiltersFormProps) {
  return (
    <form
      action="/search"
      method="GET"
      className="flex flex-col gap-4 rounded-2xl border border-[#eae9e3] bg-white p-4 sm:flex-row sm:items-end"
    >
      <input type="hidden" name="q" value={query} />
      <input type="hidden" name="sort" value={sort} />

      <label className="flex-1 text-xs text-[#777970]">
        حداقل قیمت (تومان)
        <input
          type="number"
          name="minPrice"
          min={0}
          defaultValue={minPrice ?? ""}
          placeholder="مثلاً ۵۰۰۰۰"
          className="mt-2 h-10 w-full rounded-lg border border-[#eae9e3] px-3 text-sm text-[#303b32] outline-none focus:border-[#78936e]"
        />
      </label>

      <label className="flex-1 text-xs text-[#777970]">
        حداکثر قیمت (تومان)
        <input
          type="number"
          name="maxPrice"
          min={0}
          defaultValue={maxPrice ?? ""}
          placeholder="مثلاً ۲۰۰۰۰۰۰"
          className="mt-2 h-10 w-full rounded-lg border border-[#eae9e3] px-3 text-sm text-[#303b32] outline-none focus:border-[#78936e]"
        />
      </label>

      <label className="flex cursor-pointer items-center gap-2 text-sm text-[#303b32]">
        <input
          type="checkbox"
          name="inStock"
          value="true"
          defaultChecked={inStock}
          className="h-4 w-4 accent-[#123f35]"
        />
        فقط کالاهای موجود
      </label>

      <button
        type="submit"
        className="h-10 rounded-lg bg-[#123f35] px-5 text-sm font-bold text-white transition hover:bg-[#1b5b45]"
      >
        اعمال فیلترها
      </button>
    </form>
  );
}
