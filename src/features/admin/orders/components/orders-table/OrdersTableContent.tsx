import { Search } from "lucide-react";

import OrdersTableDesktop from "./OrdersTableDesktop";
import OrdersTableMobile from "./OrdersTableMobile";
import OrdersPagination from "./OrdersPagination";

import type { AdminOrderApi } from "../../types/admin-order-api.types";
/**
 * Displays the orders table content and its loading states.
 *
 * @param props Orders, request state, and pagination information.
 * @returns Orders table, empty state, loading state, or error state.
 */
export default function OrdersTableContent({
  orders,
  total,
  page,
  totalPages,
  isLoading,
  isFetching,
  errorMessage,
  hasActiveFilters,
  onClearFilters,
  onPageChange,
  onRetry,
}: {
  orders: AdminOrderApi[];
  total: number;
  page: number;
  totalPages: number;
  isLoading: boolean;
  isFetching: boolean;
  errorMessage: string | null;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
  onPageChange: (page: number) => void;
  onRetry: () => void;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
      <div className="flex items-center justify-between border-b border-[#eae9e3] px-4 py-4 sm:px-5">
        <div>
          <h2 className="font-semibold text-[#123f35]">فهرست سفارش‌ها</h2>

          <p className="mt-1 text-xs text-gray-400">
            {total.toLocaleString("fa-IR")} سفارش پیدا شد
          </p>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onClearFilters}
            className="text-xs text-[#78936e] hover:text-[#123f35]"
          >
            حذف فیلترها
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="py-16 text-center text-sm text-gray-500">
          در حال دریافت سفارش‌ها...
        </div>
      ) : errorMessage ? (
        <div className="px-4 py-16 text-center">
          <p className="text-sm text-red-600">{errorMessage}</p>

          <button
            type="button"
            onClick={onRetry}
            className="mt-4 rounded-lg bg-[#123f35] px-4 py-2 text-sm font-medium text-white"
          >
            تلاش مجدد
          </button>
        </div>
      ) : orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
          <div className="rounded-2xl bg-gray-50 p-4 text-gray-400">
            <Search size={25} />
          </div>

          <p className="mt-4 font-medium text-gray-700">سفارشی پیدا نشد</p>

          <p className="mt-1 text-sm text-gray-400">
            عبارت جست‌وجو یا فیلترها را تغییر بده.
          </p>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-4 text-sm font-medium text-[#78936e]"
            >
              پاک کردن جست‌وجو و فیلترها
            </button>
          )}
        </div>
      ) : (
        <>
          <OrdersTableDesktop orders={orders} />
          <OrdersTableMobile orders={orders} />

          <OrdersPagination
            page={page}
            totalPages={totalPages}
            total={total}
            currentCount={orders.length}
            isFetching={isFetching}
            onPageChange={onPageChange}
          />
        </>
      )}
    </div>
  );
}
