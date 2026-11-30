import type { InventoryPaginationProps } from "./inventory-manager.types";

/**
 * Renders server-side pagination controls.
 */
export default function InventoryPagination({
  page,
  totalPages,
  onChange,
}: InventoryPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex items-center justify-between gap-3 border-t border-[#f0f0eb] px-4 py-3 sm:px-5">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className="rounded-lg border border-[#eae9e3] px-3 py-2 text-xs text-gray-600 disabled:cursor-not-allowed disabled:opacity-40"
      >
        صفحه قبل
      </button>

      <span className="text-xs text-gray-500">
        صفحه {page.toLocaleString("fa-IR")} از{" "}
        {totalPages.toLocaleString("fa-IR")}
      </span>

      <button
        type="button"
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        className="rounded-lg border border-[#eae9e3] px-3 py-2 text-xs text-gray-600 disabled:cursor-not-allowed disabled:opacity-40"
      >
        صفحه بعد
      </button>
    </div>
  );
}
