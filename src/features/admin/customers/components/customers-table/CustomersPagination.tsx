import { ChevronLeft, ChevronRight } from "lucide-react";

interface CustomersPaginationProps {
  page: number;
  totalPages: number;
  isLoading: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

/**
 * Renders customer listing pagination controls.
 *
 * @param props - Current page and pagination callbacks.
 * @returns Pagination controls.
 */
export default function CustomersPagination({
  page,
  totalPages,
  isLoading,
  onPrevious,
  onNext,
}: CustomersPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#f0efe9] pt-4">
      <p className="text-xs text-gray-500">
        صفحه{" "}
        <strong className="text-[#123f35]">
          {page.toLocaleString("fa-IR")}
        </strong>{" "}
        از{" "}
        <strong className="text-[#123f35]">
          {totalPages.toLocaleString("fa-IR")}
        </strong>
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
