"use client";

type CategorySortProps = {
  /** Currently selected sorting option. */
  value: string;

  /** Callback invoked when the sorting option changes. */
  onChange: (value: string) => void;
};

/**
 * Renders the available category product sorting options.
 *
 * The default backend ordering is based on product creation date.
 * Price sorting is applied to the products currently loaded in the page.
 *
 * @param props - Sorting component properties.
 * @returns Category sorting selector.
 */
export default function CategorySort({ value, onChange }: CategorySortProps) {
  return (
    <label className="flex items-center gap-2 text-xs text-[#777970] sm:text-sm">
      مرتب‌سازی:
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="max-w-48 rounded-xl border border-[#eae9e3] bg-white px-3 py-2.5 text-sm text-[#303b32] outline-none focus:border-[#123f35]"
      >
        <option value="newest">جدیدترین</option>

        <option value="price-asc">ارزان‌ترین</option>

        <option value="price-desc">گران‌ترین</option>
      </select>
    </label>
  );
}
