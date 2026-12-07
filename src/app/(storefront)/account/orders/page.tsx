"use client";

import { useState } from "react";
import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  PackageOpen,
  RefreshCw,
  ShoppingBag,
} from "lucide-react";

import OrderCard from "@/features/account/components/OrderCard";
import EmptyState from "@/features/shared/components/EmptyState";
import { useCustomerOrders } from "@/features/account/hooks/orders.queries";

import type { CustomerOrderStatus } from "@/features/account/types/order.types";

/**
 * Number of orders requested per page.
 */
const PAGE_SIZE = 10;

/**
 * Available customer order status filters.
 */
const filters: {
  label: string;
  value: CustomerOrderStatus | "all";
}[] = [
  { label: "همه سفارش‌ها", value: "all" },
  { label: "در انتظار تأیید", value: "PENDING" },
  { label: "تأیید شده", value: "CONFIRMED" },
  { label: "در حال آماده‌سازی", value: "PROCESSING" },
  { label: "بسته‌بندی شده", value: "PACKED" },
  { label: "ارسال شده", value: "SHIPPED" },
  { label: "تحویل شده", value: "DELIVERED" },
  { label: "لغو شده", value: "CANCELED" },
];

/**
 * Formats an ISO date for display in the Persian calendar.
 *
 * @param value - Date value returned by the backend.
 * @returns Formatted Persian date or fallback text.
 */
function formatOrderDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "نامشخص";
  }

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

/**
 * Converts a backend customer order into the order card model.
 *
 * @param order - Customer order returned by the backend.
 * @returns Data required by the order card.
 */
function mapCustomerOrderToAccountOrder(
  order: import("@/features/account/types/order.types").CustomerOrder,
) {
  return {
    id: order.id,
    orderNumber: order.orderNumber,
    createdAt: formatOrderDate(order.createdAt),
    total: Number(order.totalAmount),
    itemCount: order.items.reduce((total, item) => total + item.quantity, 0),
    status: order.status,
  };
}

/**
 * Renders the authenticated customer's order history.
 *
 * @returns Customer orders page with status filters and pagination.
 */
export default function OrdersPage() {
  const [activeFilter, setActiveFilter] = useState<CustomerOrderStatus | "all">(
    "all",
  );

  const [page, setPage] = useState(1);

  const { data, isPending, isError, error, refetch, isFetching } =
    useCustomerOrders({
      page,
      limit: PAGE_SIZE,
      ...(activeFilter !== "all" ? { status: activeFilter } : {}),
    });

  const orders = data?.data ?? [];
  const pagination = data?.meta;

  const totalOrders = pagination?.total ?? 0;
  const totalPages = Math.max(pagination?.totalPages ?? 0, 1);

  /**
   * Changes the active status filter and resets pagination.
   *
   * @param status - Selected order status filter.
   */
  function handleFilterChange(status: CustomerOrderStatus | "all"): void {
    setActiveFilter(status);
    setPage(1);
  }

  /**
   * Moves to the previous or next available page.
   *
   * @param nextPage - Requested page number.
   */
  function handlePageChange(nextPage: number): void {
    if (nextPage < 1 || nextPage > totalPages) {
      return;
    }

    setPage(nextPage);
  }

  return (
    <div className="space-y-5">
      <section className="flex items-center gap-3 rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
          <ShoppingBag size={24} />
        </div>

        <div>
          <h2 className="text-lg font-bold text-[#123f35]">سفارش‌های من</h2>

          <p className="mt-1 text-sm text-gray-500">
            مشاهده و پیگیری سفارش‌های ثبت‌شده
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-3 sm:p-4">
        <div
          className="flex gap-2 overflow-x-auto pb-1"
          aria-label="فیلتر سفارش‌ها"
        >
          {filters.map((filter) => {
            const isActive = activeFilter === filter.value;

            return (
              <button
                key={filter.value}
                type="button"
                onClick={() => handleFilterChange(filter.value)}
                aria-pressed={isActive}
                className={`shrink-0 rounded-xl px-4 py-2.5 text-sm transition ${
                  isActive
                    ? "bg-[#123f35] font-semibold text-white"
                    : "bg-[#f7f7f2] text-gray-600 hover:bg-[#edf4e9] hover:text-[#123f35]"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </section>

      {isPending ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="h-40 animate-pulse rounded-2xl border border-[#eae9e3] bg-white"
            />
          ))}
        </div>
      ) : isError ? (
        <section className="flex flex-col items-center rounded-2xl border border-[#eae9e3] bg-white px-5 py-12 text-center">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-red-50 text-red-600">
            <AlertCircle size={25} />
          </div>

          <h3 className="mt-4 font-semibold text-gray-800">
            دریافت سفارش‌ها ناموفق بود
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            {error instanceof Error
              ? error.message
              : "در دریافت اطلاعات مشکلی پیش آمد."}
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1b5144]"
          >
            <RefreshCw size={16} />
            تلاش مجدد
          </button>
        </section>
      ) : totalOrders === 0 && activeFilter === "all" ? (
        <EmptyState
          icon={PackageOpen}
          title="هنوز سفارشی ثبت نکردی"
          description="بعد از ثبت اولین سفارش، می‌تونی وضعیت و جزئیات سفارش‌هات رو از این قسمت دنبال کنی."
          actionLabel="مشاهده محصولات"
          actionHref="/products"
        />
      ) : orders.length === 0 ? (
        <section className="flex flex-col items-center rounded-2xl border border-dashed border-[#d8d8cf] bg-white px-5 py-12 text-center">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-[#edf4e9] text-[#123f35]">
            <PackageOpen size={25} />
          </div>

          <h3 className="mt-4 font-semibold text-gray-800">
            سفارشی در این دسته وجود ندارد
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            وضعیت دیگری را انتخاب کن تا سفارش‌ها نمایش داده شوند.
          </p>

          <button
            type="button"
            onClick={() => handleFilterChange("all")}
            className="mt-4 rounded-xl bg-[#123f35] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1b5144]"
          >
            نمایش همه سفارش‌ها
          </button>
        </section>
      ) : (
        <>
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-gray-600">
              {new Intl.NumberFormat("fa-IR").format(totalOrders)} سفارش
            </p>

            <span className="text-xs text-gray-400">
              {isFetching
                ? "در حال به‌روزرسانی..."
                : "جدیدترین سفارش‌ها در ابتدا"}
            </span>
          </div>

          <div className="space-y-4">
            {orders.map((order) => {
              const cardOrder = mapCustomerOrderToAccountOrder(order);

              return <OrderCard key={order.id} order={cardOrder} />;
            })}
          </div>

          {totalPages > 1 && (
            <nav
              className="flex items-center justify-between rounded-2xl border border-[#eae9e3] bg-white p-3 sm:p-4"
              aria-label="صفحه‌بندی سفارش‌ها"
            >
              <button
                type="button"
                onClick={() => handlePageChange(page - 1)}
                disabled={page <= 1 || isFetching}
                className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-sm text-[#123f35] transition hover:bg-[#edf4e9] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronRight size={18} />
                قبلی
              </button>

              <span className="text-sm text-gray-600">
                صفحه{" "}
                <strong className="text-[#123f35]">
                  {new Intl.NumberFormat("fa-IR").format(page)}
                </strong>{" "}
                از{" "}
                <strong className="text-[#123f35]">
                  {new Intl.NumberFormat("fa-IR").format(totalPages)}
                </strong>
              </span>

              <button
                type="button"
                onClick={() => handlePageChange(page + 1)}
                disabled={page >= totalPages || isFetching}
                className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-sm text-[#123f35] transition hover:bg-[#edf4e9] disabled:cursor-not-allowed disabled:opacity-40"
              >
                بعدی
                <ChevronLeft size={18} />
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}
