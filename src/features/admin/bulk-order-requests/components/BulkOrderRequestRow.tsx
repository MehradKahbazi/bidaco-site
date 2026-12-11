import Link from "next/link";
import { Eye } from "lucide-react";

import type {
  AdminBulkOrderRequest,
  BulkOrderRequestStatus,
} from "../types/bulk-order-request.types";

const statusLabels: Record<BulkOrderRequestStatus, string> = {
  AWAITING_PAYMENT: "در انتظار پرداخت",
  PAYMENT_UNDER_REVIEW: "در انتظار بررسی پرداخت",
  CONFIRMED: "تأیید شده",
  REJECTED: "رد شده",
  CANCELLED: "لغو شده",
  SHIPPED: "ارسال شده",
  DELIVERED: "تحویل شده",
};

const statusStyles: Record<BulkOrderRequestStatus, string> = {
  AWAITING_PAYMENT: "bg-amber-50 text-amber-700",
  PAYMENT_UNDER_REVIEW: "bg-blue-50 text-blue-700",
  CONFIRMED: "bg-emerald-50 text-emerald-700",
  REJECTED: "bg-red-50 text-red-700",
  CANCELLED: "bg-slate-100 text-slate-600",
  SHIPPED: "bg-blue-100 text-blue-800",
  DELIVERED: "bg-green-100 text-green-800",
};

/**
 * Formats a request amount for the admin interface.
 *
 * @param value - Monetary amount stored as a decimal string.
 * @returns Formatted amount in toman.
 */
function formatPrice(value: string): string {
  return `${Number(value).toLocaleString("fa-IR")} تومان`;
}

/**
 * Formats a request creation date.
 *
 * @param value - ISO date string.
 * @returns Localized date and time.
 */
function formatDate(value: string): string {
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "short",
    timeStyle: "short",
  }).format(new Date(value));
}

/**
 * Returns the customer's display name.
 *
 * @param request - Request containing customer information.
 * @returns Customer name or mobile number.
 */
function getCustomerName(request: AdminBulkOrderRequest): string {
  const fullName = [request.customer.firstName, request.customer.lastName]
    .filter(Boolean)
    .join(" ")
    .trim();

  return fullName || request.customer.mobile || "مشتری";
}

/**
 * Renders one bulk order request table row.
 *
 * @param request - Request displayed in the table.
 * @returns Request table row.
 */
export default function BulkOrderRequestRow({
  request,
}: {
  request: AdminBulkOrderRequest;
}) {
  return (
    <tr className="text-sm transition hover:bg-[#fafbf8]">
      <td className="px-3 py-4 font-semibold text-[#123f35]">
        {request.requestNumber}
      </td>

      <td className="px-3 py-4">
        <p className="font-medium text-gray-800">{getCustomerName(request)}</p>
        <p className="mt-1 text-xs text-gray-400" dir="ltr">
          {request.customer.mobile ?? "—"}
        </p>
      </td>

      <td className="px-3 py-4 text-gray-600">
        {request.items.length.toLocaleString("fa-IR")}
      </td>

      <td className="px-3 py-4 font-medium text-gray-700">
        {formatPrice(request.subtotal)}
      </td>

      <td className="px-3 py-4">
        <span
          className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${statusStyles[request.status]}`}
        >
          {statusLabels[request.status]}
        </span>
      </td>

      <td className="px-3 py-4 text-xs text-gray-500">
        {formatDate(request.createdAt)}
      </td>

      <td className="px-3 py-4">
        <Link
          href={`/admin/bulk-order-requests/${request.id}`}
          className="inline-flex items-center gap-1.5 rounded-lg bg-[#edf4e9] px-3 py-2 text-xs font-semibold text-[#123f35] transition hover:bg-[#dfeada]"
        >
          <Eye size={14} />
          بررسی درخواست
        </Link>
      </td>
    </tr>
  );
}
