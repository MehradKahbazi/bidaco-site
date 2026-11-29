"use client";

import { LoaderCircle } from "lucide-react";

import type { AdminCategoryApi } from "../types/category.types";

import CategoryMobileCard from "./CategoryMobileCard";
import CategoryEmptyState from "./CategoryEmptyState";

interface CategoryMobileListProps {
  /** Categories matching the current filters. */
  categories: AdminCategoryApi[];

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
 * Renders the category list for mobile screens.
 */
export default function CategoryMobileList({
  categories,
  isLoading,
  isUpdating,
  onToggle,
  onDelete,
}: CategoryMobileListProps) {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-2 rounded-2xl border border-[#eae9e3] bg-white px-5 py-12 text-sm text-gray-500 md:hidden">
        <LoaderCircle size={18} className="animate-spin" />
        در حال دریافت دسته‌بندی‌ها...
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="rounded-2xl border border-[#eae9e3] bg-white md:hidden">
        <CategoryEmptyState />
      </div>
    );
  }

  return (
    <div className="space-y-3 md:hidden">
      {categories.map((category) => (
        <CategoryMobileCard
          key={category.id}
          category={category}
          isUpdating={isUpdating}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
