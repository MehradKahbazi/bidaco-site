import { RefreshCw } from "lucide-react";

/**
 * Displays the orders page heading and refresh action.
 *
 * @param props Refresh callback and loading state.
 * @returns Administrative orders page header.
 */
export default function OrdersHeader({
  onRefresh,
  isRefreshing,
}: {
  onRefresh: () => void;
  isRefreshing: boolean;
}) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
          مدیریت سفارش‌ها
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          مشاهده، پیگیری و مدیریت سفارش‌های مشتریان
        </p>
      </div>

      <button
        type="button"
        onClick={onRefresh}
        disabled={isRefreshing}
        className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#eae9e3] bg-white px-4 py-2.5 text-sm font-medium text-[#123f35] transition hover:bg-gray-50 disabled:opacity-50"
      >
        <RefreshCw size={16} className={isRefreshing ? "animate-spin" : ""} />
        به‌روزرسانی
      </button>
    </div>
  );
}
