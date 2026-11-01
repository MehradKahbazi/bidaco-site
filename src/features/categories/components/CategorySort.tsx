"use client";

type CategorySortProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function CategorySort({ value, onChange }: CategorySortProps) {
  return (
    <label className="flex items-center gap-2 text-xs text-[#777970] sm:text-sm">
      مرتب‌سازی:
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="max-w-48 rounded-xl border border-[#eae9e3] bg-white px-3 py-2.5 text-sm text-[#303b32] outline-none focus:border-[#123f35]"
      >
        <option value="popular">محبوب‌ترین</option>
        <option value="price-asc">ارزان‌ترین</option>
        <option value="price-desc">گران‌ترین</option>
        <option value="newest">جدیدترین</option>
      </select>
    </label>
  );
}
