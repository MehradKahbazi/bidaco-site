import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";

import type { CategoryActionsProps } from "../types/category-list.types";

/**
 * Renders category edit, status toggle, and delete actions.
 */
export default function CategoryActions({
  categoryId,
  active,
  disabled = false,
  onToggle,
  onDelete,
}: CategoryActionsProps) {
  return (
    <div className="flex items-center gap-2">
      <Link
        href={`/admin/categories/${categoryId}`}
        aria-label="ویرایش دسته‌بندی"
        aria-disabled={disabled}
        tabIndex={disabled ? -1 : undefined}
        className={`flex size-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-[#edf4e9] hover:text-[#315b3d] ${
          disabled ? "pointer-events-none opacity-50" : ""
        }`}
      >
        <Pencil size={16} />
      </Link>

      <button
        type="button"
        onClick={onToggle}
        disabled={disabled}
        title={active ? "غیرفعال کردن" : "فعال کردن"}
        className="rounded-lg px-2 py-2 text-xs text-gray-500 transition hover:bg-[#f6f6f1] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {active ? "غیرفعال" : "فعال"}
      </button>

      <button
        type="button"
        onClick={onDelete}
        disabled={disabled}
        aria-label="حذف دسته‌بندی"
        className="flex size-9 items-center justify-center rounded-lg text-gray-400 transition hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}
