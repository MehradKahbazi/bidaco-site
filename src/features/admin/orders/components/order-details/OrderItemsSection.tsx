import { Package } from "lucide-react";

import type { AdminOrderApiLineItem } from "../../types/admin-order-api.types";
import SectionCard from "./SectionCard";
import { formatOrderDetailsPrice } from "./order-details.constants";

/**
 * Defines the properties of the order items section.
 */
type OrderItemsSectionProps = {
  items: AdminOrderApiLineItem[];
};

/**
 * Displays purchased products and their quantities and prices.
 *
 * @param props - Order line items.
 * @returns Order items section.
 */
export default function OrderItemsSection({ items }: OrderItemsSectionProps) {
  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <SectionCard
      title="اقلام سفارش"
      icon={Package}
      action={
        <span className="text-xs text-gray-400">
          {totalQuantity.toLocaleString("fa-IR")} عدد کالا
        </span>
      }
    >
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-3 border-b border-[#f0efe9] pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center"
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#78936e]">
                <Package size={23} />
              </div>

              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-gray-700">
                  {item.productName}
                </p>

                {item.variantTitle && (
                  <p className="mt-1 truncate text-xs text-gray-500">
                    {item.variantTitle}
                  </p>
                )}

                <p className="mt-1 text-xs text-gray-400" dir="ltr">
                  {item.sku}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-1">
              <span className="text-xs text-gray-400">
                {item.quantity.toLocaleString("fa-IR")} عدد
              </span>

              <span className="text-sm font-semibold text-[#123f35]">
                {formatOrderDetailsPrice(item.totalPrice)}
              </span>

              <span className="text-xs text-gray-400">
                هر عدد: {formatOrderDetailsPrice(item.unitPrice)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}
