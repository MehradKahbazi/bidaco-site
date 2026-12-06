import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Displays server-side pagination controls for the orders list.
 *
 * @param props Current page, pagination metadata, and page change handler.
 * @returns Pagination summary and navigation controls.
 */
export default function OrdersPagination({
  page,
  totalPages,
  total,
  currentCount,
  isFetching,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  total: number;
  currentCount: number;
  isFetching: boolean;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3 border-t border-[#eae9e3] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <p className="text-xs text-gray-500">
        صفحه {page.toLocaleString("fa-IR")} از{" "}
        {totalPages.toLocaleString("fa-IR")}
        {" · "}
        نمایش {currentCount.toLocaleString("fa-IR")} سفارش از{" "}
        {total.toLocaleString("fa-IR")}
      </p>

      <div className="flex items-center justify-end gap-2">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1 || isFetching}
          className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#eae9e3] px-3 text-xs text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={15} />
          قبلی
        </button>

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages || isFetching}
          className="inline-flex h-9 items-center gap-1 rounded-lg border border-[#eae9e3] px-3 text-xs text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          بعدی
          <ChevronLeft size={15} />
        </button>
      </div>
    </div>
  );
}
