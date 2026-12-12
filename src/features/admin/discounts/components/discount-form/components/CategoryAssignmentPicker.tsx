"use client";

import { useQuery } from "@tanstack/react-query";

import {
  adminCategoryKeys,
  getAdminCategories,
} from "@/features/admin/categories/api/categories.api";

type CategoryAssignmentPickerProps = {
  selectedIds: number[];
  onChange: (ids: number[]) => void;
};

/**
 * Loads administrative categories and manages coupon category assignments.
 *
 * @param props - Selected category identifiers and change handler.
 * @returns Category assignment selector.
 */
export default function CategoryAssignmentPicker({
  selectedIds,
  onChange,
}: CategoryAssignmentPickerProps) {
  const categoriesQuery = useQuery({
    queryKey: adminCategoryKeys.list(),
    queryFn: getAdminCategories,
  });

  const categories = categoriesQuery.data ?? [];

  /**
   * Toggles one category assignment.
   *
   * @param categoryId - Category identifier.
   */
  const toggleCategory = (categoryId: number) => {
    onChange(
      selectedIds.includes(categoryId)
        ? selectedIds.filter((id) => id !== categoryId)
        : [...selectedIds, categoryId],
    );
  };

  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h3 className="font-bold text-[#123f35]">
            دسته‌بندی‌های مشمول تخفیف
          </h3>
          <p className="mt-1 text-xs text-gray-400">
            در صورت انتخاب دسته‌بندی، تخفیف برای محصولات آن دسته‌بندی اعمال
            می‌شود.
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-[#edf4e9] px-3 py-1 text-xs text-[#123f35]">
          {selectedIds.length.toLocaleString("fa-IR")} انتخاب
        </span>
      </div>

      <div className="max-h-64 space-y-1 overflow-y-auto rounded-xl border border-[#f0efe9] p-2">
        {categoriesQuery.isLoading && (
          <p className="py-6 text-center text-xs text-gray-400">
            در حال دریافت دسته‌بندی‌ها...
          </p>
        )}

        {categoriesQuery.isError && (
          <div className="py-6 text-center text-xs text-red-600">
            دریافت دسته‌بندی‌ها با خطا مواجه شد.
            <button
              type="button"
              onClick={() => void categoriesQuery.refetch()}
              className="mr-2 underline"
            >
              تلاش مجدد
            </button>
          </div>
        )}

        {!categoriesQuery.isLoading &&
          !categoriesQuery.isError &&
          categories.length === 0 && (
            <p className="py-6 text-center text-xs text-gray-400">
              دسته‌بندی‌ای وجود ندارد.
            </p>
          )}

        {categories.map((category) => (
          <label
            key={category.id}
            className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-[#f7f7f3]"
          >
            <input
              type="checkbox"
              checked={selectedIds.includes(category.id)}
              onChange={() => toggleCategory(category.id)}
              className="h-4 w-4 accent-[#123f35]"
            />

            <span className="min-w-0 flex-1 truncate text-sm text-gray-700">
              {category.name}
            </span>

            {!category.active && (
              <span className="rounded-full bg-gray-100 px-2 py-1 text-[10px] text-gray-500">
                غیرفعال
              </span>
            )}
          </label>
        ))}
      </div>
    </section>
  );
}
