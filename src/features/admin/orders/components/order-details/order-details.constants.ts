import type { OrderStatus, PaymentStatus } from "../../types/order.types";
import type { AdminOrderStatus } from "../../types/admin-order-api.types";

/**
 * Persian labels for legacy mock order statuses.
 */
export const orderStatusLabels: Record<OrderStatus, string> = {
  pending: "در انتظار تأیید",
  confirmed: "تأیید شده",
  processing: "در حال پردازش",
  shipped: "ارسال شده",
  delivered: "تحویل شده",
  cancelled: "لغو شده",
  returned: "مرجوع شده",
};

/**
 * Tailwind styles for legacy mock order statuses.
 */
export const orderStatusStyles: Record<OrderStatus, string> = {
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-blue-50 text-blue-700",
  processing: "bg-indigo-50 text-indigo-700",
  shipped: "bg-violet-50 text-violet-700",
  delivered: "bg-emerald-50 text-emerald-700",
  cancelled: "bg-red-50 text-red-700",
  returned: "bg-orange-50 text-orange-700",
};

/**
 * Persian labels for backend order statuses.
 */
export const adminOrderStatusLabels: Record<AdminOrderStatus, string> = {
  PENDING: "در انتظار تأیید",
  CONFIRMED: "تأیید شده",
  PROCESSING: "در حال پردازش",
  PACKED: "بسته‌بندی شده",
  SHIPPED: "ارسال شده",
  DELIVERED: "تحویل شده",
  CANCELED: "لغو شده",
};

/**
 * Tailwind styles for backend order statuses.
 */
export const adminOrderStatusStyles: Record<AdminOrderStatus, string> = {
  PENDING: "bg-amber-50 text-amber-700",
  CONFIRMED: "bg-blue-50 text-blue-700",
  PROCESSING: "bg-indigo-50 text-indigo-700",
  PACKED: "bg-cyan-50 text-cyan-700",
  SHIPPED: "bg-violet-50 text-violet-700",
  DELIVERED: "bg-emerald-50 text-emerald-700",
  CANCELED: "bg-red-50 text-red-700",
};

/**
 * Persian labels for legacy mock payment statuses.
 */
export const paymentStatusLabels: Record<PaymentStatus, string> = {
  pending: "در انتظار پرداخت",
  paid: "پرداخت موفق",
  failed: "پرداخت ناموفق",
  refunded: "بازپرداخت شده",
};

/**
 * Tailwind styles for legacy mock payment statuses.
 */
export const paymentStatusStyles: Record<PaymentStatus, string> = {
  pending: "bg-amber-50 text-amber-700",
  paid: "bg-emerald-50 text-emerald-700",
  failed: "bg-red-50 text-red-700",
  refunded: "bg-slate-100 text-slate-600",
};

/**
 * Available statuses in the legacy mock details page.
 */
export const orderStatusOptions: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
];

/**
 * Formats a numeric or string amount as a Persian toman price.
 *
 * @param price - Amount in tomans.
 * @returns Formatted price with the toman unit.
 */
export function formatOrderDetailsPrice(price: number | string): string {
  const numericPrice = Number(price);

  if (!Number.isFinite(numericPrice)) {
    return "—";
  }

  return `${numericPrice.toLocaleString("fa-IR")} تومان`;
}
