import { Clock3 } from "lucide-react";

import type { AdminPaymentTransaction } from "../../types/admin-payment.types";
import { getAdminPaymentTransactionLabel } from "../../types/admin-payment.types";

/**
 * Defines the properties of the payment transaction list.
 */
type PaymentTransactionListProps = {
  transactions: AdminPaymentTransaction[];
};

/**
 * Formats a transaction timestamp for Persian display.
 *
 * @param value - ISO date string.
 * @returns Formatted Persian date.
 */
function formatTransactionDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleString("fa-IR");
}

/**
 * Displays the chronological audit history of a payment.
 *
 * @param props - Payment transaction records.
 * @returns Transaction history.
 */
export default function PaymentTransactionList({
  transactions,
}: PaymentTransactionListProps) {
  if (transactions.length === 0) {
    return (
      <p className="rounded-xl bg-gray-50 px-3 py-3 text-xs text-gray-400">
        سابقه تراکنشی برای این پرداخت ثبت نشده است.
      </p>
    );
  }

  return (
    <div className="space-y-3 border-t border-[#eae9e3] pt-3">
      <p className="text-xs font-semibold text-gray-600">تاریخچه تراکنش‌ها</p>

      <div className="space-y-3">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="flex items-start gap-3">
            <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#edf4e9] text-[#78936e]">
              <Clock3 size={14} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                <p className="text-xs font-medium text-gray-700">
                  {getAdminPaymentTransactionLabel(transaction.action)}
                </p>

                <span className="text-[11px] text-gray-400">
                  {formatTransactionDate(transaction.createdAt)}
                </span>
              </div>

              {transaction.gatewayReference && (
                <p className="mt-1 break-all text-[11px] text-gray-500">
                  شناسه مرجع:{" "}
                  <span dir="ltr">{transaction.gatewayReference}</span>
                </p>
              )}

              {transaction.note && (
                <p className="mt-1 text-xs leading-5 text-gray-500">
                  {transaction.note}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
