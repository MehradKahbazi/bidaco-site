import { useState } from "react";
import { CheckCircle2, CreditCard, WalletCards } from "lucide-react";

import { paymentOptions } from "../data/checkout-mock-data";
import type { CheckoutCustomer, PaymentMethod } from "../types/checkout.types";

type CheckoutPaymentStepProps = {
  customer: CheckoutCustomer;
  paymentMethod: PaymentMethod | null;
  onPaymentMethodChange: (method: PaymentMethod) => void;
  onBack: () => void;
  onSubmit: () => void;
};

export default function CheckoutPaymentStep({
  customer,
  paymentMethod,
  onPaymentMethodChange,
  onBack,
  onSubmit,
}: CheckoutPaymentStepProps) {
  const [showConfirmation, setShowConfirmation] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#123f35]">
          بازبینی سفارش و پرداخت
        </h2>
        <p className="mt-1 text-sm text-[#777970]">
          اطلاعات گیرنده را بررسی کن و روش پرداخت را انتخاب کن.
        </p>
      </div>

      <section className="rounded-2xl border border-[#eae9e3] p-4">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={19} className="text-[#123f35]" />
          <h3 className="font-bold text-[#303b32]">اطلاعات گیرنده</h3>
        </div>

        <p className="mt-3 text-sm leading-7 text-[#62675f]">
          {customer.firstName} {customer.lastName}
          <br />
          {customer.mobile}
          <br />
          {customer.province}، {customer.city}
          <br />
          {customer.address}
          <br />
          کد پستی: {customer.postalCode}
        </p>
      </section>

      <section className="space-y-3">
        <h3 className="font-bold text-[#303b32]">روش پرداخت</h3>

        {paymentOptions.map((option) => {
          const selected = paymentMethod === option.id;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onPaymentMethodChange(option.id)}
              aria-pressed={selected}
              className={`flex w-full items-start gap-3 rounded-2xl border p-4 text-right transition-colors ${
                selected
                  ? "border-[#123f35] bg-[#edf4e9]"
                  : "border-[#eae9e3] bg-white hover:border-[#c6d4c5]"
              }`}
            >
              <span className="mt-0.5 text-[#123f35]">
                {option.id === "online" ? (
                  <CreditCard size={21} />
                ) : (
                  <WalletCards size={21} />
                )}
              </span>

              <span className="flex-1">
                <span className="block font-semibold text-[#303b32]">
                  {option.title}
                </span>
                <span className="mt-1 block text-sm leading-6 text-[#777970]">
                  {option.description}
                </span>
              </span>

              <span
                className={`mt-1 size-4 shrink-0 rounded-full border ${
                  selected
                    ? "border-[5px] border-[#123f35]"
                    : "border border-[#d7d9d0]"
                }`}
              />
            </button>
          );
        })}
      </section>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-[#f8f8f4] p-3">
        <input
          type="checkbox"
          checked={showConfirmation}
          onChange={(event) => setShowConfirmation(event.target.checked)}
          className="mt-1 size-4 accent-[#123f35]"
        />
        <span className="text-sm leading-6 text-[#62675f]">
          اطلاعات سفارش و آدرس تحویل را بررسی کرده‌ام و تأیید می‌کنم.
        </span>
      </label>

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
          disabled={!paymentMethod || !showConfirmation}
          onClick={onSubmit}
          className="min-h-12 rounded-xl bg-[#123f35] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-40"
        >
          تأیید سفارش آزمایشی
        </button>
      </div>
    </div>
  );
}
