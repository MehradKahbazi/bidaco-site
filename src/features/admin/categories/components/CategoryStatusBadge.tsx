import type { CategoryStatusBadgeProps } from "../types/category-list.types";

/**
 * Displays the active or inactive status of a category.
 */
export default function CategoryStatusBadge({
  active,
}: CategoryStatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs ${
        active ? "bg-[#edf4e9] text-[#315b3d]" : "bg-gray-100 text-gray-500"
      }`}
    >
      {active ? "فعال" : "غیرفعال"}
    </span>
  );
}
