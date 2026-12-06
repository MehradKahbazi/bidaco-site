import { CreditCard } from "lucide-react";

import type { AdminOrderApi } from "../../types/admin-order-api.types";
import SectionCard from "./SectionCard";
import InfoRow from "./InfoRow";
import { formatOrderDetailsPrice } from "./order-details.constants";

/**
 * Defines the properties of the order payment section.
 */
type OrderPaymentSectionProps = {
  order: Pick<
    AdminOrderApi,
    "subtotal" | "discountAmount" | "shippingAmount" | "totalAmount"
  >;
};

/**
 * Displays the financial breakdown of an order.
 *
 * @param props - Order financial information.
 * @returns Order financial information section.
 */
export default function OrderPaymentSection({
  order,
}: OrderPaymentSectionProps) {
  return (
    <SectionCard title="اطلاعات مالی سفارش" icon={CreditCard}>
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
    </SectionCard>
  );
}
