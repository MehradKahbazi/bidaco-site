import { Check, Truck } from "lucide-react";
import { shippingOptions, formatPrice } from "../data/checkout-mock-data";
import type { ShippingMethod } from "../types/checkout.types";

type CheckoutShippingStepProps = {
  value: ShippingMethod | null;
  onChange: (value: ShippingMethod) => void;
  onBack: () => void;
  onContinue: () => void;
};

export default function CheckoutShippingStep({
  value,
  onChange,
  onBack,
  onContinue,
}: CheckoutShippingStepProps) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-[#123f35]">روش ارسال سفارش</h2>
        <p className="mt-1 text-sm text-[#777970]">
          روش مناسب برای دریافت سفارش را انتخاب کن.
        </p>
      </div>

      <div className="space-y-3">
        {shippingOptions.map((option) => {
          const selected = value === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id)}
              aria-pressed={selected}
              className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-right transition-colors ${
                selected
                  ? "border-[#123f35] bg-[#edf4e9]"
                  : "border-[#eae9e3] bg-white hover:border-[#c6d4c5]"
              }`}
            >
              <span
                className={`mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl ${
                  selected
                    ? "bg-[#123f35] text-white"
                    : "bg-[#f3f5ed] text-[#123f35]"
                }`}
              >
                <Truck size={19} />
              </span>

              <span className="min-w-0 flex-1">
                <span className="flex items-center justify-between gap-3">
                  <span className="font-semibold text-[#303b32]">
                    {option.title}
                  </span>
                  <span className="whitespace-nowrap text-sm font-bold text-[#123f35]">
                    {formatPrice(option.price)}
                  </span>
                </span>

                <span className="mt-1 block text-sm leading-6 text-[#777970]">
                  {option.description}
                </span>
              </span>

              <span
                className={`mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border ${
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
          disabled={!value}
          onClick={onContinue}
          className="min-h-12 rounded-xl bg-[#123f35] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-40"
        >
          ادامه و بررسی سفارش
        </button>
      </div>
    </div>
  );
}
