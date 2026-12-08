"use client";

import { Check, Truck } from "lucide-react";

import type { CheckoutShippingMethod } from "../api/checkout.api";

/**
 * Props accepted by the shipping method selection step.
 */
interface CheckoutShippingStepProps {
  /** Available active shipping methods returned by the backend. */
  methods: CheckoutShippingMethod[];

  /** Currently selected shipping method identifier. */
  value: number | null;

  /** Indicates whether shipping methods are being loaded. */
  isLoading: boolean;

  /** Indicates whether the customer has online-order items. */
  requiresShipping: boolean;

  /** Error returned while retrieving shipping methods. */
  error: string | null;

  /** Called when the customer selects a shipping method. */
  onChange: (shippingMethodId: number) => void;

  /** Called when the customer returns to the address step. */
  onBack: () => void;

  /** Called when the customer proceeds to order review. */
  onContinue: () => void;
}

/**
 * Formats a shipping price using Persian digits.
 *
 * @param price - Integer monetary amount returned by the backend.
 * @returns Formatted price with the toman currency label.
 */
function formatPrice(price: string): string {
  const amount = BigInt(price);

  return `${new Intl.NumberFormat("fa-IR").format(amount)} تومان`;
}

/**
 * Displays active shipping methods and allows the customer to select one.
 *
 * @param props - Shipping selection component properties.
 * @returns Shipping selection interface.
 *
 * @remarks
 * Shipping prices are displayed directly from the backend response.
 * The selected method identifier is submitted to the backend, where its
 * current price is loaded and validated again.
 *
 * Bulk-only checkout does not require a shipping method because no online
 * order is created in that flow.
 */
export default function CheckoutShippingStep({
  methods,
  value,
  isLoading,
  requiresShipping,
  error,
  onChange,
  onBack,
  onContinue,
}: CheckoutShippingStepProps) {
  const selectedMethodExists = methods.some((method) => method.id === value);

  const canContinue = !requiresShipping || (!isLoading && selectedMethodExists);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-[#123f35]">روش ارسال سفارش</h2>

        <p className="mt-1 text-sm leading-6 text-[#777970]">
          روش مناسب برای دریافت سفارش آنلاین را انتخاب کن.
        </p>
      </div>

      {!requiresShipping ? (
        <div className="rounded-2xl border border-[#dce8d9] bg-[#edf4e9] p-4">
          <div className="flex items-center gap-2 font-semibold text-[#123f35]">
            <Truck size={19} />
            ارسال در این مرحله لازم نیست
          </div>

          <p className="mt-2 text-sm leading-7 text-[#4f6353]">
            تمام اقلام سبد خرید به‌صورت درخواست خرید عمده ثبت می‌شوند. هماهنگی
            روش و هزینه ارسال پس از بررسی درخواست انجام خواهد شد.
          </p>
        </div>
      ) : isLoading ? (
        <div className="rounded-2xl border border-[#eae9e3] px-4 py-8 text-center text-sm text-[#777970]">
          در حال دریافت روش‌های ارسال...
        </div>
      ) : error ? (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700"
        >
          {error}
        </div>
      ) : methods.length === 0 ? (
        <div className="rounded-2xl border border-[#eadfc9] bg-[#fffaf1] p-4">
          <p className="font-semibold text-[#765522]">
            در حال حاضر روش ارسالی برای سفارش آنلاین تعریف نشده است.
          </p>

          <p className="mt-2 text-sm leading-7 text-[#76664e]">
            برای ادامه سفارش آنلاین، ابتدا باید حداقل یک روش ارسال فعال توسط
            مدیریت فروشگاه تعریف شود.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {methods.map((method) => {
            const selected = value === method.id;

            return (
              <button
                key={method.id}
                type="button"
                onClick={() => onChange(method.id)}
                aria-pressed={selected}
                className={`flex w-full items-center gap-3 rounded-2xl border p-4 text-right transition-colors ${
                  selected
                    ? "border-[#123f35] bg-[#edf4e9]"
                    : "border-[#eae9e3] bg-white hover:border-[#c6d4c5]"
                }`}
              >
                <span
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                    selected
                      ? "bg-[#123f35] text-white"
                      : "bg-[#f3f5ed] text-[#123f35]"
                  }`}
                >
                  <Truck size={19} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-[#303b32]">
                    {method.name}
                  </span>

                  <span className="mt-1 block text-sm font-bold text-[#123f35]">
                    {formatPrice(method.price)}
                  </span>
                </span>

                <span
                  className={`flex size-5 shrink-0 items-center justify-center rounded-full border ${
                    selected
                      ? "border-[#123f35] bg-[#123f35] text-white"
                      : "border-[#d7d9d0] text-transparent"
                  }`}
                >
                  <Check size={12} />
                </span>
              </button>
            );
          })}
        </div>
      )}

      <div className="flex flex-col-reverse gap-3 border-t border-[#eae9e3] pt-5 sm:flex-row sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="min-h-12 rounded-xl border border-[#e3e4dc] px-6 text-sm font-semibold text-[#123f35] transition-colors hover:bg-[#f8f8f4]"
        >
          بازگشت
        </button>

        <button
          type="button"
          disabled={!canContinue}
          onClick={onContinue}
          className="min-h-12 rounded-xl bg-[#123f35] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-40"
        >
          ادامه و بررسی سفارش
        </button>
      </div>
    </div>
  );
}
