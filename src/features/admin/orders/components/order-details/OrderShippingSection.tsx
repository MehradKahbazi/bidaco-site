import { MapPin, Truck } from "lucide-react";

import type {
  AdminOrderApiShipment,
  AdminOrderApiShippingAddress,
} from "../../types/admin-order-api.types";
import SectionCard from "./SectionCard";
import InfoRow from "./InfoRow";

/**
 * Defines the properties of the order shipping section.
 */
type OrderShippingSectionProps = {
  shippingAddress: AdminOrderApiShippingAddress | null;
  shipments: AdminOrderApiShipment[];
};

/**
 * Displays the shipping address, shipping method, shipment status,
 * and carrier tracking information.
 *
 * @param props - Shipping address snapshot and shipment records.
 * @returns Order shipping information section.
 */
export default function OrderShippingSection({
  shippingAddress,
  shipments,
}: OrderShippingSectionProps) {
  const shipmentStatusLabels = {
    PENDING: "در انتظار آماده‌سازی",
    PREPARING: "در حال آماده‌سازی",
    SHIPPED: "ارسال شده",
    DELIVERED: "تحویل شده",
    CANCELED: "لغو شده",
  } as const;

  return (
    <SectionCard title="اطلاعات ارسال" icon={MapPin}>
      <div className="space-y-5">
        {!shippingAddress ? (
          <p className="py-3 text-sm text-gray-400">
            اطلاعات نشانی ارسال برای این سفارش ثبت نشده است.
          </p>
        ) : (
          <div className="space-y-1">
            <InfoRow
              label="تحویل‌گیرنده"
              value={shippingAddress.receiverName}
            />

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

        {shipments.length > 0 && (
          <div className="space-y-4 border-t border-[#f0efe9] pt-4">
            <div className="flex items-center gap-2">
              <Truck size={17} className="text-[#123f35]" />
              <h4 className="text-sm font-semibold text-gray-800">
                اطلاعات مرسوله
              </h4>
            </div>

            {shipments.map((shipment) => (
              <div
                key={shipment.id}
                className="space-y-2 rounded-xl bg-gray-50 p-3"
              >
                <InfoRow
                  label="روش ارسال"
                  value={shipment.shippingMethod?.name ?? "نامشخص"}
                />

                <InfoRow
                  label="وضعیت مرسوله"
                  value={shipmentStatusLabels[shipment.status]}
                />

                <InfoRow
                  label="کد رهگیری"
                  value={shipment.trackingNumber || "ثبت نشده"}
                  dir="ltr"
                />

                {shipment.shippedAt && (
                  <InfoRow
                    label="تاریخ ارسال"
                    value={new Date(shipment.shippedAt).toLocaleString("fa-IR")}
                  />
                )}

                {shipment.deliveredAt && (
                  <InfoRow
                    label="تاریخ تحویل"
                    value={new Date(shipment.deliveredAt).toLocaleString(
                      "fa-IR",
                    )}
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </SectionCard>
  );
}
