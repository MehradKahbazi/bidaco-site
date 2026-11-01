"use client";

import { useState } from "react";
import { CheckCircle2, ShieldCheck } from "lucide-react";

import CheckoutStepper from "@/features/checkout/components/CheckoutStepper";
import CheckoutAddressStep from "@/features/checkout/components/CheckoutAddressStep";
import CheckoutShippingStep from "@/features/checkout/components/CheckoutShippingStep";
import CheckoutPaymentStep from "@/features/checkout/components/CheckoutPaymentStep";
import CheckoutOrderSummary from "@/features/checkout/components/CheckoutOrderSummary";

import type {
  CheckoutState,
  CheckoutStep,
} from "@/features/checkout/types/checkout.types";

const initialState: CheckoutState = {
  currentStep: 1,
  customer: {
    firstName: "",
    lastName: "",
    mobile: "",
    province: "",
    city: "",
    address: "",
    postalCode: "",
  },
  shippingMethod: null,
  paymentMethod: null,
};

type CheckoutStatus = "editing" | "submitted";

export default function CheckoutPage() {
  const [state, setState] = useState<CheckoutState>(initialState);
  const [status, setStatus] = useState<CheckoutStatus>("editing");
  const [error, setError] = useState("");

  function goToStep(step: CheckoutStep) {
    setError("");
    setState((previous) => ({
      ...previous,
      currentStep: step,
    }));
  }

  function updateCustomer(customer: CheckoutState["customer"]) {
    setState((previous) => ({
      ...previous,
      customer,
    }));
  }

  function continueFromAddress() {
    const { mobile, postalCode } = state.customer;

    if (!/^09\d{9}$/.test(mobile)) {
      setError("شماره موبایل باید با 09 شروع شود و ۱۱ رقم داشته باشد.");
      return;
    }

    if (!/^\d{10}$/.test(postalCode)) {
      setError("کد پستی باید دقیقاً ۱۰ رقم باشد.");
      return;
    }

    setError("");
    goToStep(2);
  }

  function continueFromShipping() {
    if (!state.shippingMethod) {
      setError("لطفاً یک روش ارسال انتخاب کن.");
      return;
    }

    setError("");
    goToStep(3);
  }

  function submitOrder() {
    if (!state.paymentMethod) {
      setError("لطفاً روش پرداخت را انتخاب کن.");
      return;
    }

    setError("");
    setStatus("submitted");
  }

  if (status === "submitted") {
    return (
      <main dir="rtl" className="min-h-[70vh] bg-[#fffefb] px-4 py-12">
        <div className="mx-auto max-w-xl rounded-3xl border border-[#dce8d9] bg-white p-6 text-center shadow-sm sm:p-10">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#edf4e9] text-[#123f35]">
            <CheckCircle2 size={34} />
          </div>

          <h1 className="mt-5 text-2xl font-bold text-[#123f35]">
            سفارش آزمایشی ثبت شد
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#777970]">
            فرایند رابط کاربری با موفقیت تکمیل شد. هنوز سفارشی در سرور ثبت نشده
            و هیچ پرداخت واقعی انجام نشده است.
          </p>

          <button
            type="button"
            onClick={() => {
              setState(initialState);
              setStatus("editing");
              setError("");
            }}
            className="mt-6 min-h-12 rounded-xl bg-[#123f35] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548]"
          >
            بازگشت به Checkout
          </button>
        </div>
      </main>
    );
  }

  return (
    <main dir="rtl" className="min-h-screen bg-[#fffefb] pb-12">
      <div className="mx-auto max-w-[1170px] px-4 py-6 sm:px-6 sm:py-10">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-[#123f35]">تکمیل سفارش</h1>

          <p className="mt-2 text-sm leading-6 text-[#777970]">
            اطلاعات را تکمیل کن تا سفارش خود را نهایی کنی.
          </p>
        </div>

        <div className="mb-8 rounded-2xl border border-[#eae9e3] bg-white px-3 py-5 sm:px-8 sm:py-6">
          <CheckoutStepper
            currentStep={state.currentStep}
            onStepClick={goToStep}
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_350px]">
          <section className="min-w-0 rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
            {error && (
              <p
                role="alert"
                className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
              >
                {error}
              </p>
            )}

            {state.currentStep === 1 && (
              <CheckoutAddressStep
                customer={state.customer}
                onChange={updateCustomer}
                onContinue={continueFromAddress}
              />
            )}

            {state.currentStep === 2 && (
              <CheckoutShippingStep
                value={state.shippingMethod}
                onChange={(shippingMethod) => {
                  setState((previous) => ({
                    ...previous,
                    shippingMethod,
                  }));
                  setError("");
                }}
                onBack={() => goToStep(1)}
                onContinue={continueFromShipping}
              />
            )}

            {state.currentStep === 3 && (
              <CheckoutPaymentStep
                customer={state.customer}
                paymentMethod={state.paymentMethod}
                onPaymentMethodChange={(paymentMethod) => {
                  setState((previous) => ({
                    ...previous,
                    paymentMethod,
                  }));
                  setError("");
                }}
                onBack={() => goToStep(2)}
                onSubmit={submitOrder}
              />
            )}
          </section>

          <div className="space-y-4 lg:sticky lg:top-5">
            <CheckoutOrderSummary shippingMethod={state.shippingMethod} />

            <div className="flex items-start gap-3 rounded-2xl bg-[#edf4e9] p-4">
              <ShieldCheck
                size={21}
                className="mt-0.5 shrink-0 text-[#123f35]"
              />

              <p className="text-xs leading-6 text-[#4f6353]">
                اطلاعات این فرایند فعلاً فقط در state مرورگر نگهداری می‌شوند.
                ثبت نهایی و پرداخت واقعی پس از اتصال API پیاده‌سازی خواهند شد.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
