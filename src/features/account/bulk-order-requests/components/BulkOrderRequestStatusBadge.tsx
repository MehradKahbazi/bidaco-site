import type { CustomerBulkOrderRequestStatus } from "../types/bulk-order-request.types";

const statusLabels: Record<CustomerBulkOrderRequestStatus, string> = {
  AWAITING_PAYMENT: "در انتظار پرداخت",
  PAYMENT_UNDER_REVIEW: "در انتظار بررسی پرداخت",
  CONFIRMED: "تأیید نهایی شده",
  SHIPPED: "ارسال شده",
  DELIVERED: "تحویل شده",
  REJECTED: "رد شده",
  CANCELLED: "لغو شده",
};

const statusClasses: Record<CustomerBulkOrderRequestStatus, string> = {
  AWAITING_PAYMENT: "bg-amber-50 text-amber-700",
  PAYMENT_UNDER_REVIEW: "bg-blue-50 text-blue-700",
  CONFIRMED: "bg-emerald-50 text-emerald-700",
  SHIPPED: "bg-indigo-50 text-indigo-700",
  DELIVERED: "bg-green-50 text-green-700",
  REJECTED: "bg-red-50 text-red-700",
  CANCELLED: "bg-slate-100 text-slate-600",
};

type Props = {
  status: CustomerBulkOrderRequestStatus;
};

/**
 * Displays a localized bulk request status.
 *
 * @param props - Request status.
 * @returns Status badge.
 */
export default function BulkOrderRequestStatusBadge({ status }: Props) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-semibold ${statusClasses[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
