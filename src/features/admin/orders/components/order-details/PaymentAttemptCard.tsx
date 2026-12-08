import {
  BadgeCheck,
  CircleAlert,
  CreditCard,
  RefreshCcw,
  XCircle,
} from "lucide-react";

import type { AdminPayment } from "../../types/admin-payment.types";
import {
  ADMIN_PAYMENT_GATEWAY_LABELS,
  ADMIN_PAYMENT_METHOD_LABELS,
  ADMIN_PAYMENT_STATUS_LABELS,
  ADMIN_PAYMENT_STATUS_STYLES,
} from "../../types/admin-payment.types";

import { formatOrderDetailsPrice } from "./order-details.constants";
import PaymentTransactionList from "./PaymentTransactionList";

/**
 * Defines the properties of a payment attempt card.
 */
type PaymentAttemptCardProps = {
  payment: AdminPayment;
};

/**
 * Maps payment statuses to their corresponding icon components.
 *
 * @remarks
 * All icon components are defined at module scope to prevent
 * creating component types during rendering.
 */
const PAYMENT_STATUS_ICONS = {
  SUCCESS: BadgeCheck,
  FAILED: XCircle,
  REFUNDED: RefreshCcw,
} as const;

/**
 * Formats an ISO date for Persian display.
 *
 * @param value - ISO date string or null.
 * @returns Formatted Persian date.
 */
function formatPaymentDate(value: string | null): string {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleString("fa-IR");
}

/**
 * Displays one payment attempt and its transaction history.
 *
 * @param props - Payment record.
 * @returns Payment attempt card.
 */
export default function PaymentAttemptCard({
  payment,
}: PaymentAttemptCardProps) {
  const StatusIcon =
    PAYMENT_STATUS_ICONS[payment.status as keyof typeof PAYMENT_STATUS_ICONS] ??
    CircleAlert;

  const gatewayLabel = payment.gateway
    ? (ADMIN_PAYMENT_GATEWAY_LABELS[payment.gateway] ?? payment.gateway)
    : null;

  return (
    <div className="rounded-xl border border-[#eae9e3] p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
            <CreditCard size={17} />
          </div>

          <div>
            <p className="text-sm font-semibold text-gray-700">
              پرداخت شماره {payment.id.toLocaleString("fa-IR")}
            </p>

            <p className="mt-1 text-xs text-gray-400">
              {ADMIN_PAYMENT_METHOD_LABELS[payment.paymentMethod]}
              {gatewayLabel ? ` · ${gatewayLabel}` : ""}
            </p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium ${ADMIN_PAYMENT_STATUS_STYLES[payment.status]}`}
        >
          <StatusIcon size={14} />

          {ADMIN_PAYMENT_STATUS_LABELS[payment.status]}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#eae9e3] pt-3 sm:grid-cols-2">
        <div>
          <p className="text-xs text-gray-400">مبلغ پرداخت</p>

          <p className="mt-1 text-sm font-semibold text-[#123f35]">
            {formatOrderDetailsPrice(payment.amount)}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-400">زمان ایجاد پرداخت</p>

          <p className="mt-1 text-xs text-gray-600">
            {formatPaymentDate(payment.createdAt)}
          </p>
        </div>

        <div>
          <p className="text-xs text-gray-400">زمان پرداخت موفق</p>

          <p className="mt-1 text-xs text-gray-600">
            {formatPaymentDate(payment.paidAt)}
          </p>
        </div>

        {payment.transactionId && (
          <div>
            <p className="text-xs text-gray-400">شناسه تراکنش</p>

            <p dir="ltr" className="mt-1 break-all text-xs text-gray-600">
              {payment.transactionId}
            </p>
          </div>
        )}
      </div>

      <div className="mt-4">
        <PaymentTransactionList transactions={payment.transactions ?? []} />
      </div>
    </div>
  );
}
