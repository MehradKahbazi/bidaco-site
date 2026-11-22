import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProductsPaginationProps {
  page: number;
  totalPages: number;
  isLoading: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

/**
 * Renders product listing pagination controls.
 *
 * @param props - Current page, page count, and navigation handlers.
 * @returns Product pagination controls.
 */
export default function ProductsPagination({
  page,
  totalPages,
  isLoading,
  onPrevious,
  onNext,
}: ProductsPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#eae9e3] bg-white px-4 py-3">
      <p className="text-xs text-gray-500">
        صفحه{" "}
        <span className="font-semibold text-[#123f35]">
          {page.toLocaleString("fa-IR")}
        </span>{" "}
        از{" "}
        <span className="font-semibold text-[#123f35]">
          {totalPages.toLocaleString("fa-IR")}
        </span>
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrevious}
          disabled={isLoading || page <= 1}
          className="inline-flex items-center gap-1 rounded-xl border border-[#eae9e3] px-3 py-2 text-xs font-semibold text-[#123f35] transition hover:bg-[#fafaf7] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight size={15} />
          قبلی
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={isLoading || page >= totalPages}
          className="inline-flex items-center gap-1 rounded-xl border border-[#eae9e3] px-3 py-2 text-xs font-semibold text-[#123f35] transition hover:bg-[#fafaf7] disabled:cursor-not-allowed disabled:opacity-40"
        >
          بعدی
          <ChevronLeft size={15} />
        </button>
      </div>
    </div>
  );
}
