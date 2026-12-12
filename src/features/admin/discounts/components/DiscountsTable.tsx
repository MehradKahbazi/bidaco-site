"use client";

import { useCallback } from "react";
import { X } from "lucide-react";

import DiscountsTableHeader from "./discounts-table/components/DiscountsTableHeader";
import DiscountsStats from "./discounts-table/components/DiscountsStats";
import DiscountsFilters from "./discounts-table/components/DiscountsFilters";
import DiscountsDesktopTable from "./discounts-table/components/DiscountsDesktopTable";
import DiscountsMobileList from "./discounts-table/components/DiscountsMobileList";
import DiscountDeleteDialog from "./discounts-table/components/DiscountDeleteDialog";

import { useDiscountsTable } from "./discounts-table/hooks/useDiscountsTable";

/**
 * Renders the administrative coupon management page.
 *
 * @returns Coupon management interface.
 */
export default function DiscountsTable() {
  const {
    filteredCoupons,
    pagination,
    page,
    search,
    status,
    stats,
    selectedCoupon,
    notice,
    isLoading,
    isError,
    isDeleting,
    updatingCouponId,
    setPage,
    setSelectedCoupon,
    setNotice,
    handleSearchChange,
    handleStatusChange,
    handleDelete,
    handleToggleStatus,
  } = useDiscountsTable();

  /**
   * Copies a coupon code to the clipboard.
   *
   * @param code - Coupon code to copy.
   * @returns Resolves after the clipboard operation.
   */
  const handleCopy = useCallback(
    async (code: string) => {
      try {
        await navigator.clipboard.writeText(code);
        setNotice(`کد ${code} کپی شد.`);
      } catch {
        setNotice("کپی کردن کد در این مرورگر امکان‌پذیر نیست.");
      }
    },
    [setNotice],
  );

  return (
    <div className="space-y-6" dir="rtl">
      <DiscountsTableHeader />

      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-800">
          <span>{notice}</span>

          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="بستن پیام"
          >
            <X size={17} />
          </button>
        </div>
      )}

      <DiscountsStats
        total={stats.total}
        active={stats.active}
        inactive={stats.inactive}
        totalUsage={stats.totalUsage}
      />

      <div className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
        <DiscountsFilters
          search={search}
          status={status}
          onSearchChange={handleSearchChange}
          onStatusChange={handleStatusChange}
        />

        {isLoading && (
          <div className="py-16 text-center text-sm text-gray-500">
            در حال دریافت کدهای تخفیف...
          </div>
        )}

        {isError && !isLoading && (
          <div className="py-12 text-center">
            <p className="text-sm text-red-600">
              دریافت کدهای تخفیف با خطا مواجه شد.
            </p>

            <p className="mt-2 text-xs text-gray-500">
              اتصال Backend و دسترسی discounts.read را بررسی کنید.
            </p>
          </div>
        )}

        {!isLoading && !isError && (
          <>
            <div className="mt-5">
              <DiscountsDesktopTable
                coupons={filteredCoupons}
                updatingCouponId={updatingCouponId}
                onCopy={handleCopy}
                onToggleStatus={handleToggleStatus}
                onDelete={setSelectedCoupon}
              />

              <DiscountsMobileList
                coupons={filteredCoupons}
                onCopy={handleCopy}
                onDelete={setSelectedCoupon}
              />
            </div>

            {pagination && pagination.totalPages > 1 && (
              <div className="mt-5 flex flex-col items-center justify-between gap-3 border-t border-[#f0efe9] pt-4 sm:flex-row">
                <p className="text-xs text-gray-500">
                  صفحه {page.toLocaleString("fa-IR")} از{" "}
                  {pagination.totalPages.toLocaleString("fa-IR")}
                  {" · "}
                  مجموع {pagination.total.toLocaleString("fa-IR")} کد
                </p>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={page <= 1}
                    onClick={() => setPage((current) => current - 1)}
                    className="rounded-lg border border-[#eae9e3] px-4 py-2 text-xs text-gray-600 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    صفحه قبل
                  </button>

                  <button
                    type="button"
                    disabled={page >= pagination.totalPages}
                    onClick={() => setPage((current) => current + 1)}
                    className="rounded-lg border border-[#eae9e3] px-4 py-2 text-xs text-gray-600 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    صفحه بعد
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <DiscountDeleteDialog
        coupon={selectedCoupon}
        isDeleting={isDeleting}
        onClose={() => setSelectedCoupon(null)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
