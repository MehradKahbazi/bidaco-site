import type {
  AdminBulkOrderRequest,
  BulkOrderRequestStatus,
  PaymentEvidenceStatus,
} from "../types/bulk-order-request.types";

/**
 * Converts a decimal monetary string to localized Persian numerals.
 *
 * @param value - Integer amount stored as a decimal string.
 * @returns Formatted amount in toman.
 */
export function formatBulkOrderPrice(value: string): string {
  try {
    return `${new Intl.NumberFormat("fa-IR").format(BigInt(value))} تومان`;
  } catch {
    return `${value} تومان`;
  }
}

/**
 * Formats an ISO date for the Persian admin interface.
 *
 * @param value - ISO date string.
 * @returns Localized date and time.
 */
export function formatBulkOrderDate(value: string): string {
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

/**
 * Resolves the display name of a bulk order customer.
 *
 * @param request - Request containing customer information.
 * @returns Customer name, mobile number, or fallback label.
 */
export function getBulkOrderCustomerName(
  request: AdminBulkOrderRequest,
): string {
  const fullName = [request.customer.firstName, request.customer.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();

  return fullName || request.customer.mobile || "مشتری";
}

/**
 * Returns the Persian label for a bulk request status.
 *
 * @param status - Bulk order request status.
 * @returns Localized status label.
 */
export function getBulkOrderStatusLabel(
  status: BulkOrderRequestStatus,
): string {
  const labels: Record<BulkOrderRequestStatus, string> = {
    AWAITING_PAYMENT: "در انتظار پرداخت",
    PAYMENT_UNDER_REVIEW: "در انتظار بررسی پرداخت",
    CONFIRMED: "تأیید نهایی شده",
    SHIPPED: "ارسال شده",
    DELIVERED: "تحویل شده",
    REJECTED: "رد شده",
    CANCELLED: "لغو شده",
  };

  return labels[status];
}

/**
 * Returns the Persian label for a payment evidence status.
 *
 * @param status - Payment evidence review status.
 * @returns Localized evidence status label.
 */
export function getPaymentEvidenceStatusLabel(
  status: PaymentEvidenceStatus,
): string {
  const labels: Record<PaymentEvidenceStatus, string> = {
    PENDING: "در انتظار بررسی",
    VERIFIED: "تأیید شده",
    REJECTED: "رد شده",
  };

  return labels[status];
}

/**
 * Resolves the CSS classes for a bulk request status.
 *
 * @param status - Bulk order request status.
 * @returns Tailwind classes for the status badge.
 */
export function getBulkOrderStatusClasses(
  status: BulkOrderRequestStatus,
): string {
  const styles: Record<BulkOrderRequestStatus, string> = {
    AWAITING_PAYMENT: "bg-amber-50 text-amber-700",
    PAYMENT_UNDER_REVIEW: "bg-blue-50 text-blue-700",
    CONFIRMED: "bg-emerald-50 text-emerald-700",
    SHIPPED: "bg-sky-50 text-sky-700",
    DELIVERED: "bg-green-50 text-green-700",
    REJECTED: "bg-red-50 text-red-700",
    CANCELLED: "bg-slate-100 text-slate-600",
  };

  return styles[status];
}

/**
 * Returns the Persian label for a payment evidence status.
 *
 * @param status - Payment evidence review status.
 * @returns Localized evidence status label.
 */
export function getPaymentEvidenceStatusClasses(
  status: PaymentEvidenceStatus,
): string {
  const styles: Record<PaymentEvidenceStatus, string> = {
    PENDING: "bg-amber-50 text-amber-700",
    VERIFIED: "bg-emerald-50 text-emerald-700",
    REJECTED: "bg-red-50 text-red-700",
  };

  return styles[status];
}
