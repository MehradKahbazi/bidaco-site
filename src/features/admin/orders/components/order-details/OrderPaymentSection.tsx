"use client";

import { CreditCard } from "lucide-react";

import { useAdminOrderPayments } from "../../hooks/admin-payments.queries";
import type { AdminOrderApi } from "../../types/admin-order-api.types";

import { useAdminPermission } from "../../../contexts/AdminPermissionsContext";

import SectionCard from "./SectionCard";
import InfoRow from "./InfoRow";
import PaymentAttemptCard from "./PaymentAttemptCard";
import { formatOrderDetailsPrice } from "./order-details.constants";

/**
 * Defines the properties of the order payment section.
 */
type OrderPaymentSectionProps = {
  orderId: number;
  order: Pick<
    AdminOrderApi,
    "subtotal" | "discountAmount" | "shippingAmount" | "totalAmount"
  >;
};

/**
 * Displays the financial breakdown and authorized payment history.
 *
 * @param props - Order identifier and financial information.
 * @returns Order payment information section.
 */
export default function OrderPaymentSection({
  orderId,
  order,
}: OrderPaymentSectionProps) {
  const canReadPayments = useAdminPermission("payments.read");

  const {
    data: payments = [],
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useAdminOrderPayments(orderId, canReadPayments);

  return (
    <SectionCard title="اطلاعات مالی و پرداخت" icon={CreditCard}>
      <div className="space-y-1">
        <InfoRow
          label="مبلغ کالاها"
          value={formatOrderDetailsPrice(order.subtotal)}
        />

        <InfoRow
          label="تخفیف"
          value={formatOrderDetailsPrice(order.discountAmount)}
        />

        <InfoRow
          label="هزینه ارسال"
          value={formatOrderDetailsPrice(order.shippingAmount)}
        />

        <div className="mt-2 flex items-center justify-between gap-3 border-t border-[#eae9e3] pt-4">
          <span className="text-sm font-semibold text-gray-700">
            مبلغ نهایی
          </span>

          <span className="text-base font-bold text-[#123f35]">
            {formatOrderDetailsPrice(order.totalAmount)}
          </span>
        </div>
      </div>

      {canReadPayments && (
        <div className="mt-5 space-y-3 border-t border-[#eae9e3] pt-4">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-sm font-semibold text-gray-700">
              سوابق پرداخت
            </h3>

            <span className="text-xs text-gray-400">
              {payments.length.toLocaleString("fa-IR")} پرداخت
            </span>
          </div>

          {isLoading ? (
            <div className="space-y-3">
              <div className="h-28 animate-pulse rounded-xl bg-gray-100" />
              <div className="h-20 animate-pulse rounded-xl bg-gray-100" />
            </div>
          ) : isError ? (
            <div className="rounded-xl border border-red-100 bg-red-50 p-3">
              <p className="text-xs leading-6 text-red-700">
                دریافت سوابق پرداخت با مشکل مواجه شد.
              </p>

              <button
                type="button"
                onClick={() => refetch()}
                disabled={isRefetching}
                className="mt-2 text-xs font-medium text-red-700 underline disabled:opacity-50"
              >
                {isRefetching ? "در حال دریافت..." : "تلاش مجدد"}
              </button>
            </div>
          ) : payments.length === 0 ? (
            <p className="rounded-xl bg-gray-50 px-3 py-4 text-xs leading-6 text-gray-400">
              هنوز هیچ تلاش پرداختی برای این سفارش ثبت نشده است.
            </p>
          ) : (
            <div className="space-y-3">
              {payments.map((payment) => (
                <PaymentAttemptCard key={payment.id} payment={payment} />
              ))}
            </div>
          )}
        </div>
      )}
    </SectionCard>
  );
}
