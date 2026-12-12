import { MapPin } from "lucide-react";

import type { AdminCustomerDetailAddressApi } from "../../types/admin-customer-detail-api.types";

/**
 * Displays the customer's saved delivery addresses.
 *
 * @param props - Saved customer addresses.
 * @returns Customer addresses section.
 */
export default function CustomerAddressesSection({
  addresses,
}: {
  addresses: AdminCustomerDetailAddressApi[];
}) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
      <div className="flex items-center gap-2">
        <MapPin size={19} className="text-[#78936e]" />

        <h2 className="font-bold text-[#123f35]">آدرس‌های ثبت‌شده</h2>

        <span className="rounded-full bg-[#f7f7f3] px-2 py-0.5 text-xs text-gray-500">
          {addresses.length.toLocaleString("fa-IR")}
        </span>
      </div>

      {addresses.length === 0 ? (
        <p className="py-10 text-center text-sm text-gray-400">
          آدرسی برای این مشتری ثبت نشده است.
        </p>
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-2">
          {addresses.map((address) => (
            <div
              key={address.id}
              className="rounded-xl border border-[#f0efe9] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold text-[#123f35]">
                  {address.title || "آدرس بدون عنوان"}
                </p>

                {address.isDefault && (
                  <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] text-green-700">
                    پیش‌فرض
                  </span>
                )}
              </div>

              <p className="mt-3 text-sm text-gray-600">
                گیرنده: {address.receiverName}
              </p>

              <p className="mt-2 text-sm leading-7 text-gray-600">
                {address.province}، {address.city}، {address.address}
              </p>

              <div className="mt-3 flex flex-wrap justify-between gap-2 text-xs text-gray-400">
                <span>کد پستی: {address.postalCode}</span>
                <span dir="ltr">{address.mobile}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
