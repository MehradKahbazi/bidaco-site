import { SlidersHorizontal } from "lucide-react";

/**
 * Displays the empty state when no attributes match the current filters.
 *
 * @returns The attributes empty state.
 */
export default function AttributeEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
      <SlidersHorizontal size={32} className="text-gray-300" />

      <p className="mt-3 text-sm font-medium text-gray-600">
        ویژگی‌ای پیدا نشد
      </p>

      <p className="mt-1 text-xs text-gray-400">
        عبارت جست‌وجو یا فیلترها را تغییر بده.
      </p>
    </div>
  );
}
