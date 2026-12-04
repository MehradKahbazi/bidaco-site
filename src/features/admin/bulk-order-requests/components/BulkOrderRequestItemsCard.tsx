import { Package } from "lucide-react";

import type { BulkOrderRequestItem } from "../types/bulk-order-request.types";
import { formatBulkOrderPrice } from "../utils/bulk-order-request.utils";

/**
 * Displays the immutable product snapshots of a bulk order request.
 *
 * @param items - Product variant snapshots stored on the request.
 * @returns Request items card.
 */
export default function BulkOrderRequestItemsCard({
  items,
}: {
  items: BulkOrderRequestItem[];
}) {
  const subtotal = items.reduce(
    (total, item) => total + BigInt(item.totalPrice),
    BigInt(0),
  );

  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <div className="mb-5 flex items-center gap-2">
        <Package size={19} className="text-[#456b50]" />
        <h2 className="font-bold text-gray-800">اقلام درخواست</h2>
        <span className="mr-auto rounded-full bg-[#edf4e9] px-2.5 py-1 text-xs text-[#456b50]">
          {items.length.toLocaleString("fa-IR")} قلم
        </span>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex flex-col gap-3 border-b border-[#f0efe9] pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center"
          >
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#f7f8f5] text-[#456b50]">
              <Package size={20} />
            </div>

            <div className="min-w-0 flex-1">
              <p className="font-semibold text-gray-800">{item.productName}</p>

              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-gray-400">
                <span dir="ltr">SKU: {item.sku}</span>
                {item.variantTitle && <span>{item.variantTitle}</span>}
                {item.variantId && (
                  <span>
                    شناسه تنوع: {item.variantId.toLocaleString("fa-IR")}
                  </span>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between gap-5 sm:justify-end">
              <div className="text-left">
                <p className="text-xs text-gray-400">تعداد</p>
                <p className="mt-1 font-semibold text-gray-700">
                  {item.quantity.toLocaleString("fa-IR")}
                </p>
              </div>

              <div className="min-w-32 text-left">
                <p className="text-xs text-gray-400">قیمت واحد</p>
                <p className="mt-1 text-sm text-gray-700">
                  {formatBulkOrderPrice(item.unitPrice)}
                </p>
              </div>

              <div className="min-w-36 text-left">
                <p className="text-xs text-gray-400">مبلغ ردیف</p>
                <p className="mt-1 font-bold text-[#123f35]">
                  {formatBulkOrderPrice(item.totalPrice)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-[#eae9e3] pt-4">
        <span className="text-sm font-semibold text-gray-700">
          جمع کل درخواست
        </span>
        <span className="text-lg font-black text-[#123f35]">
          {formatBulkOrderPrice(subtotal.toString())}
        </span>
      </div>
    </section>
  );
}
