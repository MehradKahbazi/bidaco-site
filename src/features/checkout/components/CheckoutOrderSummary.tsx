"use client";

import { useState } from "react";

import type { CartItem } from "@/features/cart/api/cart.api";
import type {
  CheckoutCouponPreview,
  CheckoutShippingMethod,
} from "@/features/checkout/api/checkout.api";
import type { CheckoutPurchaseMode } from "@/features/checkout/types/checkout-session.types";

/**
 * Props accepted by the checkout order summary.
 */
type CheckoutOrderSummaryProps = {
  items: CartItem[];
  shippingMethod: CheckoutShippingMethod | null;
  purchaseMode: CheckoutPurchaseMode;
  couponCode: string | null;
  couponPreview: CheckoutCouponPreview | null;
  isValidatingCoupon: boolean;
  isCouponDisabled: boolean;
  onApplyCoupon: (code: string) => Promise<void>;
  onRemoveCoupon: () => void;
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
 * Parses a monetary value returned by the backend.
 *
 * @param value - Monetary amount represented as a string.
 * @returns Parsed amount, or null when invalid.
 */
function parsePrice(value: string | null | undefined): number | null {
  if (typeof value !== "string" || !value.trim()) {
    return null;
  }

  const amount = Number(value);

  return Number.isFinite(amount) && amount >= 0 ? amount : null;
}

/**
 * Calculates the subtotal using backend-calculated cart line totals.
 *
 * @param items - Cart items included in the calculation.
 * @returns Sum of all item totals, or null when a line total is invalid.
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

  return parsePrice(shippingMethod.price);
}

/**
 * Displays cart items, purchase groups, and coupon allocations.
 *
 * @param props - Checkout order summary properties.
 * @returns Checkout order summary.
 *
 * @remarks
 * Coupon discount amounts are calculated by the backend.
 * Retail and bulk allocations are displayed and deducted independently.
 * Shipping is added only to the online order total.
 */
export default function CheckoutOrderSummary({
  items,
  shippingMethod,
  purchaseMode,
  couponCode,
  couponPreview,
  isValidatingCoupon,
  isCouponDisabled,
  onApplyCoupon,
  onRemoveCoupon,
}: CheckoutOrderSummaryProps) {
  const [couponInput, setCouponInput] = useState(couponCode ?? "");

  const onlineItems =
    purchaseMode === "ALL_BULK"
      ? []
      : items.filter(
          (item) => item.quantity <= item.variant.maxOnlineOrderQuantity,
        );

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

  const retailDiscountAmount = couponPreview
    ? parsePrice(couponPreview.retailDiscountAmount)
    : 0;

  const bulkDiscountAmount = couponPreview
    ? parsePrice(couponPreview.bulkDiscountAmount)
    : 0;

  const totalDiscountAmount = couponPreview
    ? parsePrice(couponPreview.discountAmount)
    : 0;

  const onlineSubtotalAfterDiscount =
    onlineSubtotal !== null && retailDiscountAmount !== null
      ? Math.max(0, onlineSubtotal - retailDiscountAmount)
      : null;

  const bulkSubtotalAfterDiscount =
    bulkSubtotal !== null && bulkDiscountAmount !== null
      ? Math.max(0, bulkSubtotal - bulkDiscountAmount)
      : null;

  const onlineTotal =
    onlineSubtotalAfterDiscount !== null && shippingAmount !== null
      ? onlineSubtotalAfterDiscount + shippingAmount
      : null;

  const cartValue =
    onlineSubtotal !== null && bulkSubtotal !== null
      ? onlineSubtotal + bulkSubtotal
      : null;

  const hasCartItems = items.length > 0;

  /**
   * Submits the entered coupon code for backend validation.
   *
   * @returns Promise resolved after coupon validation.
   */
  async function handleApplyCoupon(): Promise<void> {
    await onApplyCoupon(couponInput);
  }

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

      {hasCartItems && (
        <div className="border-t border-[#eae9e3] p-4">
          <h3 className="mb-3 text-sm font-bold text-[#123f35]">کد تخفیف</h3>

          {couponCode && couponPreview ? (
            <div className="rounded-xl border border-[#cbdccb] bg-[#f3f8f1] p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-xs text-[#526b56]">کد تخفیف اعمال‌شده</p>

                  <p className="mt-1 truncate text-sm font-bold tracking-wide text-[#123f35]">
                    {couponCode}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={isCouponDisabled || isValidatingCoupon}
                  onClick={onRemoveCoupon}
                  className="shrink-0 text-xs font-semibold text-red-700 transition-colors hover:text-red-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  حذف کد
                </button>
              </div>

              <div className="mt-3 space-y-2 border-t border-[#dce8d9] pt-3 text-xs">
                {onlineItems.length > 0 && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#526b56]">تخفیف سفارش آنلاین</span>

                    <span className="font-semibold text-[#287344]">
                      {formatPrice(retailDiscountAmount)}
                    </span>
                  </div>
                )}

                {bulkItems.length > 0 && (
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[#526b56]">تخفیف درخواست عمده</span>

                    <span className="font-semibold text-[#287344]">
                      {formatPrice(bulkDiscountAmount)}
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between gap-2 border-t border-[#dce8d9] pt-2">
                  <span className="font-medium text-[#526b56]">
                    مجموع تخفیف
                  </span>

                  <span className="font-bold text-[#287344]">
                    {formatPrice(totalDiscountAmount)}
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                type="text"
                value={couponInput}
                disabled={isCouponDisabled || isValidatingCoupon}
                onChange={(event) => setCouponInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    void handleApplyCoupon();
                  }
                }}
                placeholder="کد تخفیف را وارد کن"
                maxLength={80}
                dir="ltr"
                className="min-h-11 min-w-0 flex-1 rounded-xl border border-[#eae9e3] bg-white px-3 text-sm text-[#303b32] outline-none transition-colors placeholder:text-right placeholder:text-[#a0a097] focus:border-[#123f35] disabled:cursor-not-allowed disabled:bg-[#f5f5f1]"
              />

              <button
                type="button"
                disabled={
                  isCouponDisabled || isValidatingCoupon || !couponInput.trim()
                }
                onClick={() => void handleApplyCoupon()}
                className="min-h-11 shrink-0 rounded-xl bg-[#123f35] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isValidatingCoupon ? "در حال بررسی..." : "اعمال کد"}
              </button>
            </div>
          )}

          {purchaseMode === "ALL_BULK" && (
            <p className="mt-2 text-xs leading-5 text-[#777970]">
              در این حالت تمام تخفیف معتبر، روی درخواست خرید عمده اعمال می‌شود.
            </p>
          )}
        </div>
      )}

      <div className="space-y-3 border-t border-[#eae9e3] bg-[#fdfdfa] p-4 text-sm">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#777970]">جمع سفارش آنلاین</span>

          <span className="font-medium text-[#303b32]">
            {formatPrice(onlineSubtotal)}
          </span>
        </div>

        {couponPreview && onlineItems.length > 0 && (
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#287344]">تخفیف سفارش آنلاین</span>

            <span className="font-semibold text-[#287344]">
              {retailDiscountAmount === null
                ? "نامشخص"
                : `− ${formatPrice(retailDiscountAmount)}`}
            </span>
          </div>
        )}

        {onlineItems.length > 0 && (
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#777970]">سفارش آنلاین پس از تخفیف</span>

            <span className="font-medium text-[#303b32]">
              {formatPrice(onlineSubtotalAfterDiscount)}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-3 border-t border-[#f0efe9] pt-3">
          <span className="text-[#777970]">جمع درخواست عمده</span>

          <span className="font-medium text-[#303b32]">
            {formatPrice(bulkSubtotal)}
          </span>
        </div>

        {couponPreview && bulkItems.length > 0 && (
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#287344]">تخفیف درخواست عمده</span>

            <span className="font-semibold text-[#287344]">
              {bulkDiscountAmount === null
                ? "نامشخص"
                : `− ${formatPrice(bulkDiscountAmount)}`}
            </span>
          </div>
        )}

        {bulkItems.length > 0 && (
          <div className="flex items-center justify-between gap-3">
            <span className="text-[#777970]">درخواست عمده پس از تخفیف</span>

            <span className="font-medium text-[#303b32]">
              {formatPrice(bulkSubtotalAfterDiscount)}
            </span>
          </div>
        )}

        {onlineItems.length > 0 && (
          <>
            <div className="flex items-center justify-between gap-3 border-t border-[#f0efe9] pt-3">
              <span className="text-[#777970]">روش ارسال</span>

              <span className="text-left font-medium text-[#303b32]">
                {shippingMethod?.name ?? "انتخاب نشده"}
              </span>
            </div>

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
