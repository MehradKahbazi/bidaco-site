import Image from "next/image";
import {
  checkoutProducts,
  formatPrice,
  shippingOptions,
} from "../data/checkout-mock-data";
import type { ShippingMethod } from "../types/checkout.types";

type CheckoutOrderSummaryProps = {
  shippingMethod: ShippingMethod | null;
};

export default function CheckoutOrderSummary({
  shippingMethod,
}: CheckoutOrderSummaryProps) {
  const subtotal = checkoutProducts.reduce(
    (total, product) => total + product.unitPrice * product.quantity,
    0,
  );

  const shippingCost =
    shippingOptions.find((option) => option.id === shippingMethod)?.price ?? 0;

  const total = subtotal + shippingCost;

  return (
    <aside className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
      <div className="border-b border-[#eae9e3] px-4 py-4">
        <h2 className="font-bold text-[#123f35]">خلاصه سفارش</h2>
      </div>

      <div className="space-y-4 p-4">
        {checkoutProducts.map((product) => (
          <div key={product.id} className="flex items-center gap-3">
            <div className="relative size-[62px] shrink-0 overflow-hidden rounded-xl bg-[#f8f8f4]">
              <Image
                src={product.image}
                alt={product.title}
                fill
                sizes="62px"
                className="object-contain p-1"
              />
            </div>

            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-sm font-medium leading-6 text-[#303b32]">
                {product.title}
              </p>
              <p className="mt-1 text-xs text-[#777970]">
                تعداد: {product.quantity}
              </p>
            </div>

            <p className="shrink-0 text-xs font-semibold text-[#303b32]">
              {formatPrice(product.unitPrice * product.quantity)}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-3 border-t border-[#eae9e3] bg-[#fdfdfa] p-4 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#777970]">جمع محصولات</span>
          <span className="font-medium text-[#303b32]">
            {formatPrice(subtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-[#777970]">هزینه ارسال</span>
          <span className="font-medium text-[#303b32]">
            {shippingMethod ? formatPrice(shippingCost) : "پس از انتخاب ارسال"}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#eae9e3] pt-3">
          <span className="font-bold text-[#123f35]">مبلغ قابل پرداخت</span>
          <span className="text-base font-bold text-[#123f35]">
            {formatPrice(total)}
          </span>
        </div>
      </div>
    </aside>
  );
}
