import { MapPin } from "lucide-react";

import type { AdminOrderApiShippingAddress } from "../../types/admin-order-api.types";
import SectionCard from "./SectionCard";
import InfoRow from "./InfoRow";

/**
 * Defines the properties of the order shipping section.
 */
type OrderShippingSectionProps = {
  shippingAddress: AdminOrderApiShippingAddress | null;
};

/**
 * Displays the shipping address stored with the order.
 *
 * @param props - Shipping address snapshot.
 * @returns Order shipping information section.
 */
export default function OrderShippingSection({
  shippingAddress,
}: OrderShippingSectionProps) {
  return (
    <SectionCard title="اطلاعات ارسال" icon={MapPin}>
      {!shippingAddress ? (
        <p className="py-3 text-sm text-gray-400">
          اطلاعات نشانی ارسال برای این سفارش ثبت نشده است.
        </p>
      ) : (
        <div className="space-y-1">
          <InfoRow label="تحویل‌گیرنده" value={shippingAddress.receiverName} />

          <InfoRow
            label="شماره تماس"
            value={shippingAddress.mobile}
            dir="ltr"
          />

          <InfoRow label="استان" value={shippingAddress.province} />

          <InfoRow label="شهر" value={shippingAddress.city} />

          <div className="border-t border-[#f0efe9] pt-3">
            <p className="text-xs text-gray-500">نشانی کامل</p>

            <p className="mt-2 text-sm leading-7 text-gray-700">
              {shippingAddress.address}
            </p>
          </div>

          <InfoRow
            label="کد پستی"
            value={shippingAddress.postalCode}
            dir="ltr"
          />
        </div>
      )}
    </SectionCard>
  );
}
