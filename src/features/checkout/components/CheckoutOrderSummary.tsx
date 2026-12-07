import type { CartItem } from "@/features/cart/api/cart.api";

/**
 * Props accepted by the checkout order summary.
 */
type CheckoutOrderSummaryProps = {
  /** Cart items captured for the current checkout session. */
  items: CartItem[];
};

/**
 * Formats a monetary amount using Persian locale digits.
 *
 * @param amount - Amount in the store currency.
 * @returns Formatted amount with the toman currency label.
 */
function formatPrice(amount: number): string {
  return `${new Intl.NumberFormat("fa-IR").format(amount)} تومان`;
}

/**
 * Calculates the subtotal of a collection of cart items.
 *
 * @param items - Cart items included in the calculation.
 * @returns Sum of all item prices multiplied by their quantities.
 */
function calculateSubtotal(items: CartItem[]): number {
  return items.reduce(
    (total, item) => total + item.variant.price * item.quantity,
    0,
  );
}

/**
 * Displays cart items and separates online and bulk purchase groups.
 *
 * @param props - Order summary component properties.
 * @returns Checkout order summary.
 *
 * @remarks
 * An entire cart line is assigned to one purchase flow.
 * Quantities at or below the variant online limit are online items.
 * Quantities above that limit are bulk request items.
 */
export default function CheckoutOrderSummary({
  items,
}: CheckoutOrderSummaryProps) {
  const onlineItems = items.filter(
    (item) => item.quantity <= item.variant.maxOnlineOrderQuantity,
  );

  const bulkItems = items.filter(
    (item) => item.quantity > item.variant.maxOnlineOrderQuantity,
  );

  const onlineSubtotal = calculateSubtotal(onlineItems);
  const bulkSubtotal = calculateSubtotal(bulkItems);
  const total = onlineSubtotal + bulkSubtotal;

  return (
    <aside className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
      <div className="border-b border-[#eae9e3] px-4 py-4">
        <h2 className="font-bold text-[#123f35]">خلاصه سبد خرید</h2>
      </div>

      <div className="space-y-4 p-4">
        {items.map((item) => {
          const isBulk = item.quantity > item.variant.maxOnlineOrderQuantity;

          const lineTotal = item.variant.price * item.quantity;

          return (
            <div
              key={item.id}
              className="flex items-start justify-between gap-3"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium leading-6 text-[#303b32]">
                  {item.variant.product.name}
                </p>

                <p className="mt-1 text-xs leading-5 text-[#777970]">
                  کد کالا: {item.variant.sku}
                </p>

                <p className="mt-1 text-xs text-[#777970]">
                  تعداد: {item.quantity}
                </p>

                <span
                  className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
                    isBulk
                      ? "bg-[#fff3df] text-[#8a5a18]"
                      : "bg-[#edf4e9] text-[#365746]"
                  }`}
                >
                  {isBulk ? "درخواست خرید عمده" : "سفارش آنلاین"}
                </span>
              </div>

              <p className="shrink-0 text-xs font-semibold text-[#303b32]">
                {formatPrice(lineTotal)}
              </p>
            </div>
          );
        })}
      </div>

      <div className="space-y-3 border-t border-[#eae9e3] bg-[#fdfdfa] p-4 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#777970]">جمع سفارش آنلاین</span>

          <span className="font-medium text-[#303b32]">
            {formatPrice(onlineSubtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-[#777970]">جمع درخواست عمده</span>

          <span className="font-medium text-[#303b32]">
            {formatPrice(bulkSubtotal)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-[#777970]">هزینه ارسال</span>

          <span className="font-medium text-[#303b32]">فعلاً صفر</span>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#eae9e3] pt-3">
          <span className="font-bold text-[#123f35]">مجموع ارزش سبد</span>

          <span className="text-base font-bold text-[#123f35]">
            {formatPrice(total)}
          </span>
        </div>
      </div>
    </aside>
  );
}
