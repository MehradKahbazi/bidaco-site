import { FolderTree } from "lucide-react";

/**
 * Displays an empty state when no categories match the filters.
 */
export default function CategoryEmptyState() {
  return (
    <div className="flex flex-col items-center justify-center px-5 py-12 text-center">
      <FolderTree size={32} className="text-gray-300" />

      <p className="mt-3 text-sm font-medium text-gray-600">
        دسته‌بندی‌ای پیدا نشد
      </p>

      <p className="mt-1 text-xs text-gray-400">
        عبارت جست‌وجو یا فیلترها را تغییر بده.
      </p>
    </div>
  );
}
