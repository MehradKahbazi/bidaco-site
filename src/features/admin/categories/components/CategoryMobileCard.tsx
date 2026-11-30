"use client";

import type { AdminCategoryApi } from "../types/category.types";

import CategoryActions from "./CategoryActions";
import CategoryStatusBadge from "./CategoryStatusBadge";
import CategoryThumbnail from "./CategoryThumbnail";

interface CategoryMobileCardProps {
  /** Category displayed in the card. */
  category: AdminCategoryApi;

  /** Whether a category action is being processed. */
  isUpdating: boolean;

  /** Called when the category active status should change. */
  onToggle: (category: AdminCategoryApi) => void;

  /** Called when the category should be deleted. */
  onDelete: (category: AdminCategoryApi) => void;
}

/**
 * Renders a single category card for mobile screens.
 */
export default function CategoryMobileCard({
  category,
  isUpdating,
  onToggle,
  onDelete,
}: CategoryMobileCardProps) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-4">
      {/* Category information */}
      <div className="flex items-start gap-3">
        <CategoryThumbnail image={category.image} name={category.name} />

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-medium text-gray-800">{category.name}</p>

            <CategoryStatusBadge active={category.active} />
          </div>

          <p
            dir="ltr"
            className="mt-1 truncate text-right text-xs text-gray-400"
          >
            {category.slug}
          </p>

          <p className="mt-2 text-xs text-gray-500">
            شناسه: {category.id.toLocaleString("fa-IR")}
          </p>

          <p className="mt-1 text-xs text-gray-500">
            تعداد محصولات: {category.productCount.toLocaleString("fa-IR")}
          </p>
        </div>
      </div>

      {/* Category actions */}
      <div className="mt-4 flex justify-end border-t border-[#f0f0eb] pt-3">
        <CategoryActions
          categoryId={category.id}
          active={category.active}
          disabled={isUpdating}
          onToggle={() => onToggle(category)}
          onDelete={() => onDelete(category)}
        />
      </div>
    </div>
  );
}
