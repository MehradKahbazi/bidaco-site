import { MapPin, Truck } from "lucide-react";

import type {
  BulkOrderDeliveryAddress,
  BulkOrderDeliveryShippingMethod,
} from "../types/bulk-order-delivery.types";

interface BulkOrderDeliveryInfoProps {
  address: BulkOrderDeliveryAddress | null;
  shippingMethod: BulkOrderDeliveryShippingMethod | null;
}

/**
 * Formats a monetary amount stored as an integer string.
 *
 * @param value - Monetary amount.
 * @returns Localized amount in toman.
 */
function formatPrice(value: string): string {
  try {
    return `${new Intl.NumberFormat("fa-IR").format(BigInt(value))} تومان`;
  } catch {
    return `${value} تومان`;
  }
}

/**
 * Displays the delivery address and shipping method of a bulk request.
 *
 * @param props - Delivery information.
 * @returns Delivery information section.
 */
export default function BulkOrderDeliveryInfo({
  address,
  shippingMethod,
}: BulkOrderDeliveryInfoProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <h2 className="mb-4 font-bold text-[#123f35]">اطلاعات تحویل و ارسال</h2>

      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex items-start gap-3">
          <MapPin size={19} className="mt-1 shrink-0 text-[#78936e]" />

          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-700">آدرس تحویل</p>

            {address ? (
              <>
                <p className="mt-2 text-sm font-medium text-gray-800">
                  {address.title || "آدرس تحویل"}
                </p>

                <p className="mt-1 text-sm leading-7 text-gray-600">
                  {address.receiverName} - {address.mobile}
                </p>

                <p className="text-sm leading-7 text-gray-600">
                  {address.province}، {address.city}، {address.address}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  کد پستی: {address.postalCode}
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm text-gray-400">
                اطلاعات آدرس برای این درخواست ثبت نشده است.
              </p>
            )}
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Truck size={19} className="mt-1 shrink-0 text-[#78936e]" />

          <div>
            <p className="text-sm font-semibold text-gray-700">روش ارسال</p>

            {shippingMethod ? (
              <>
                <p className="mt-2 text-sm font-medium text-gray-800">
                  {shippingMethod.name}
                </p>

                <p className="mt-1 text-sm text-[#123f35]">
                  هزینه ارسال: {formatPrice(shippingMethod.price)}
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm text-gray-400">
                روش ارسال برای این درخواست ثبت نشده است.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
