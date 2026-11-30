"use client";

import { LoaderCircle } from "lucide-react";

import type { AdminCategoryApi } from "../types/category.types";

import CategoryActions from "./CategoryActions";
import CategoryEmptyState from "./CategoryEmptyState";
import CategoryStatusBadge from "./CategoryStatusBadge";
import CategoryThumbnail from "./CategoryThumbnail";

interface CategoryDesktopTableProps {
  /** Categories matching the current filters. */
  categories: AdminCategoryApi[];

  /** Complete category list used to resolve parent names. */
  allCategories: AdminCategoryApi[];

  /** Whether the initial category request is loading. */
  isLoading: boolean;

  /** Whether a category action is being processed. */
  isUpdating: boolean;

  /** Called when a category's active status should change. */
  onToggle: (category: AdminCategoryApi) => void;

  /** Called when a category should be deleted. */
  onDelete: (category: AdminCategoryApi) => void;
}

/**
 * Renders the desktop category management table.
 */
export default function CategoryDesktopTable({
  categories,
  allCategories,
  isLoading,
  isUpdating,
  onToggle,
  onDelete,
}: CategoryDesktopTableProps) {
  const inactiveCount = allCategories.filter(
    (category) => !category.active,
  ).length;

  return (
    <div className="hidden overflow-hidden rounded-2xl border border-[#eae9e3] bg-white md:block">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-right">
          <thead className="bg-[#fafbf8] text-xs text-gray-500">
            <tr>
              <th className="px-5 py-4 font-medium">دسته‌بندی</th>
              <th className="px-5 py-4 font-medium">آدرس</th>
              <th className="px-5 py-4 font-medium">دسته‌بندی والد</th>
              <th className="px-5 py-4 font-medium">تعداد محصول</th>
              <th className="px-5 py-4 font-medium">وضعیت</th>
              <th className="px-5 py-4 font-medium">عملیات</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#f0f0eb]">
            {categories.map((category) => {
              const parentCategory = allCategories.find(
                (item) => item.id === category.parentId,
              );

              return (
                <tr key={category.id} className="transition hover:bg-[#fcfcfa]">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <CategoryThumbnail
                        image={category.image}
                        name={category.name}
                      />

                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {category.name}
                        </p>

                        <p className="mt-1 text-xs text-gray-400">
                          {category.id.toLocaleString("fa-IR")}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td
                    dir="ltr"
                    className="px-5 py-4 text-right text-xs text-gray-500"
                  >
                    {category.slug}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {parentCategory?.name ?? "—"}
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-600">
                    {category.productCount.toLocaleString("fa-IR")}
                  </td>

                  <td className="px-5 py-4">
                    <CategoryStatusBadge active={category.active} />
                  </td>

                  <td className="px-5 py-4">
                    <CategoryActions
                      categoryId={category.id}
                      active={category.active}
                      disabled={isUpdating}
                      onToggle={() => onToggle(category)}
                      onDelete={() => onDelete(category)}
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center gap-2 px-5 py-12 text-sm text-gray-500">
          <LoaderCircle size={18} className="animate-spin" />
          در حال دریافت دسته‌بندی‌ها...
        </div>
      ) : categories.length === 0 ? (
        <CategoryEmptyState />
      ) : null}

      <div className="border-t border-[#f0f0eb] px-5 py-4 text-xs text-gray-400">
        نمایش {categories.length.toLocaleString("fa-IR")} از{" "}
        {allCategories.length.toLocaleString("fa-IR")} دسته‌بندی
        {inactiveCount > 0 && (
          <span className="mr-3">
            · {inactiveCount.toLocaleString("fa-IR")} دسته‌بندی غیرفعال
          </span>
        )}
      </div>
    </div>
  );
}
