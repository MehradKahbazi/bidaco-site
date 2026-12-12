import Link from "next/link";
import { ShoppingBag } from "lucide-react";

import {
  ADMIN_ORDER_STATUS_LABELS,
  ADMIN_ORDER_STATUS_STYLES,
} from "@/features/admin/orders/types/admin-order-api.types";

import type { AdminCustomerDetailOrderApi } from "../../types/admin-customer-detail-api.types";

/**
 * Formats a date using the Persian calendar.
 *
 * @param value - ISO date value.
 * @returns Formatted Persian date.
 */
function formatDate(value: string): string {
  return new Intl.DateTimeFormat("fa-IR").format(new Date(value));
}

/**
 * Formats a monetary amount in Iranian toman.
 *
 * @param value - Monetary amount.
 * @returns Formatted amount.
 */
function formatPrice(value: string): string {
  return `${Number(value).toLocaleString("fa-IR")} تومان`;
}

/**
 * Displays the customer's order history.
 *
 * @param props - Customer orders.
 * @returns Customer order history section.
 */
export default function CustomerOrdersSection({
  orders,
}: {
  orders: AdminCustomerDetailOrderApi[];
}) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
      <div className="flex items-center gap-2">
        <ShoppingBag size={19} className="text-[#78936e]" />

        <h2 className="font-bold text-[#123f35]">سفارش‌های مشتری</h2>

        <span className="rounded-full bg-[#f7f7f3] px-2 py-0.5 text-xs text-gray-500">
          {orders.length.toLocaleString("fa-IR")}
        </span>
      </div>

      {orders.length === 0 ? (
        <p className="py-10 text-center text-sm text-gray-400">
          این مشتری هنوز سفارشی ثبت نکرده است.
        </p>
      ) : (
        <div className="mt-5 space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="flex flex-col gap-3 rounded-xl border border-[#f0efe9] p-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-semibold text-[#123f35]">
                  سفارش #{order.orderNumber}
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  {formatDate(order.createdAt)}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                <span className="text-sm font-medium text-gray-700">
                  {formatPrice(order.totalAmount)}
                </span>

                <span
                  className={`rounded-full px-2.5 py-1 text-xs ${
                    ADMIN_ORDER_STATUS_STYLES[order.status]
                  }`}
                >
                  {ADMIN_ORDER_STATUS_LABELS[order.status]}
                </span>

                <Link
                  href={`/admin/orders/${order.id}`}
                  className="rounded-lg bg-[#edf4e9] px-3 py-2 text-xs font-medium text-[#123f35] transition hover:bg-[#dfeada]"
                >
                  جزئیات سفارش
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
