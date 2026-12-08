import type { CartItem } from "@/features/cart/api/cart.api";
import type { CheckoutShippingMethod } from "@/features/checkout/api/checkout.api";
import type { CheckoutPurchaseMode } from "@/features/checkout/types/checkout-session.types";

/**
 * Props accepted by the checkout order summary.
 */
type CheckoutOrderSummaryProps = {
  /** Cart items captured for the current checkout session. */
  items: CartItem[];

  /** Selected shipping method. */
  shippingMethod: CheckoutShippingMethod | null;

  /** Selected checkout purchase mode. */
  purchaseMode: CheckoutPurchaseMode;
};

/**
 * Formats a monetary amount using Persian locale digits.
 *
 * @param amount - Amount in the store currency.
 * @returns Formatted amount with the toman currency label.
 */
function formatPrice(amount: number | null): string {
  if (amount === null || !Number.isFinite(amount)) {
    return "نامشخص";
  }

  return `${new Intl.NumberFormat("fa-IR").format(amount)} تومان`;
}

/**
 * Calculates the subtotal using backend-calculated cart line totals.
 *
 * @param items - Cart items included in the calculation.
 * @returns Sum of all item totals, or null when a line total is invalid.
 *
 * @remarks
 * The cart API provides totalPrice for each item. Using this value avoids
 * recalculating prices from potentially changed variant prices.
 */
function calculateSubtotal(items: CartItem[]): number | null {
  let subtotal = 0;

  for (const item of items) {
    if (!Number.isFinite(item.totalPrice) || item.totalPrice < 0) {
      return null;
    }

    subtotal += item.totalPrice;
  }

  return Number.isFinite(subtotal) ? subtotal : null;
}

/**
 * Parses the selected shipping method price.
 *
 * @param shippingMethod - Selected shipping method, if available.
 * @returns Valid shipping amount, or null when unavailable or invalid.
 */
function getShippingAmount(
  shippingMethod: CheckoutShippingMethod | null,
): number | null {
  if (!shippingMethod) {
    return null;
  }

  const rawPrice = shippingMethod.price;

  if (typeof rawPrice !== "string" || !rawPrice.trim()) {
    return null;
  }

  const amount = Number(rawPrice);

  if (!Number.isFinite(amount) || amount < 0) {
    return null;
  }

  return amount;
}

/**
 * Displays cart items and separates online and bulk purchase groups.
 *
 * @param props - Checkout order summary properties.
 * @returns Checkout order summary.
 *
 * @remarks
 * In SPLIT mode, cart lines are classified according to each variant's
 * maximum online order quantity.
 *
 * In ALL_BULK mode, all cart lines are displayed as bulk request items.
 *
 * Shipping is charged only for the online order. The selected shipping
 * method is displayed in both modes because delivery selection is mandatory.
 *
 * Cart line totals are taken from the cart API response rather than
 * recalculated using the current variant price.
 */
export default function CheckoutOrderSummary({
  items,
  shippingMethod,
  purchaseMode,
}: CheckoutOrderSummaryProps) {
  /**
   * Determines which cart lines belong to the online order.
   */
  const onlineItems =
    purchaseMode === "ALL_BULK"
      ? []
      : items.filter(
          (item) => item.quantity <= item.variant.maxOnlineOrderQuantity,
        );

  /**
   * Determines which cart lines belong to the bulk request.
   */
  const bulkItems =
    purchaseMode === "ALL_BULK"
      ? items
      : items.filter(
          (item) => item.quantity > item.variant.maxOnlineOrderQuantity,
        );

  const onlineSubtotal = calculateSubtotal(onlineItems);
  const bulkSubtotal = calculateSubtotal(bulkItems);

  const shippingAmount =
    onlineItems.length > 0 ? getShippingAmount(shippingMethod) : 0;

  const onlineTotal =
    onlineSubtotal !== null && shippingAmount !== null
      ? onlineSubtotal + shippingAmount
      : null;

  const cartValue =
    onlineSubtotal !== null && bulkSubtotal !== null
      ? onlineSubtotal + bulkSubtotal
      : null;

  return (
    <aside className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
      <div className="border-b border-[#eae9e3] px-4 py-4">
        <h2 className="font-bold text-[#123f35]">خلاصه سبد خرید</h2>
      </div>

      <div className="space-y-4 p-4">
        {items.map((item) => {
          const isBulk =
            purchaseMode === "ALL_BULK" ||
            item.quantity > item.variant.maxOnlineOrderQuantity;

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
                {formatPrice(item.totalPrice)}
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
          <span className="text-[#777970]">روش ارسال</span>

          <span className="text-left font-medium text-[#303b32]">
            {shippingMethod?.name ?? "انتخاب نشده"}
          </span>
        </div>

        {onlineItems.length > 0 && (
          <>
            <div className="flex items-center justify-between gap-3">
              <span className="text-[#777970]">هزینه ارسال سفارش آنلاین</span>

              <span className="font-medium text-[#303b32]">
                {shippingAmount === null
                  ? "پس از انتخاب روش ارسال"
                  : formatPrice(shippingAmount)}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-[#eae9e3] pt-3">
              <span className="font-bold text-[#123f35]">
                مبلغ قابل پرداخت آنلاین
              </span>

              <span className="text-base font-bold text-[#123f35]">
                {onlineTotal === null
                  ? "پس از انتخاب روش ارسال"
                  : formatPrice(onlineTotal)}
              </span>
            </div>
          </>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-[#eae9e3] pt-3">
          <span className="text-xs text-[#777970]">ارزش کالاهای سبد</span>

          <span className="font-semibold text-[#303b32]">
            {formatPrice(cartValue)}
          </span>
        </div>
      </div>
    </aside>
  );
}
