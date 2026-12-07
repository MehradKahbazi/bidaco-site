"use client";

import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";

import CheckoutAddressStep from "@/features/checkout/components/CheckoutAddressStep";
import CheckoutOrderSummary from "@/features/checkout/components/CheckoutOrderSummary";
import CheckoutPaymentStep from "@/features/checkout/components/CheckoutPaymentStep";
import CheckoutStepper from "@/features/checkout/components/CheckoutStepper";
import CheckoutSuccess from "@/features/checkout/components/CheckoutSuccess";

import { useCheckout } from "@/features/checkout/hooks/useCheckout";

/**
 * Renders the complete checkout experience.
 *
 * @returns Checkout page content, including its steps and completion state.
 */
export default function CheckoutPageContent() {
  const router = useRouter();
  const checkout = useCheckout();

  /**
   * Handles checkout submission without exposing an unhandled rejected promise.
   *
   * @returns Promise resolved after the submission attempt.
   */
  async function handleSubmit(): Promise<void> {
    try {
      await checkout.submitCheckout();
    } catch {
      // The hook stores and exposes the error message for the UI.
    }
  }

  /**
   * Leaves the completed checkout and returns the customer to the storefront.
   *
   * @returns Nothing.
   */
  function handleRestart(): void {
    router.push("/");
  }

  if (checkout.isComplete && checkout.submission) {
    return (
      <CheckoutSuccess
        submission={checkout.submission}
        onRestart={handleRestart}
      />
    );
  }

  if (checkout.isCartLoading || checkout.isAddressesLoading) {
    return (
      <main
        dir="rtl"
        className="flex min-h-[60vh] items-center justify-center bg-[#fffefb] px-4"
      >
        <p className="text-sm text-[#777970]">
          در حال دریافت اطلاعات تسویه‌حساب...
        </p>
      </main>
    );
  }

  if (checkout.cartError || checkout.addressesError) {
    return (
      <main
        dir="rtl"
        className="flex min-h-[60vh] items-center justify-center bg-[#fffefb] px-4"
      >
        <div className="w-full max-w-md rounded-2xl border border-[#eae9e3] bg-white p-6 text-center">
          <p className="text-sm leading-7 text-red-700">
            دریافت اطلاعات تسویه‌حساب با خطا مواجه شد.
          </p>

          <button
            type="button"
            onClick={() => void checkout.refreshCheckoutData()}
            className="mt-5 min-h-11 rounded-xl bg-[#123f35] px-5 text-sm font-semibold text-white"
          >
            تلاش مجدد
          </button>
        </div>
      </main>
    );
  }

  if (checkout.cartItems.length === 0 && !checkout.submission?.cartSnapshot) {
    return (
      <main
        dir="rtl"
        className="flex min-h-[60vh] items-center justify-center bg-[#fffefb] px-4"
      >
        <div className="w-full max-w-md rounded-2xl border border-[#eae9e3] bg-white p-6 text-center">
          <h1 className="text-lg font-bold text-[#123f35]">
            سبد خرید خالی است
          </h1>

          <p className="mt-2 text-sm leading-7 text-[#777970]">
            برای ادامه فرایند خرید، ابتدا محصولی به سبد خرید اضافه کن.
          </p>

          <button
            type="button"
            onClick={handleRestart}
            className="mt-5 min-h-11 rounded-xl bg-[#123f35] px-5 text-sm font-semibold text-white"
          >
            بازگشت به فروشگاه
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
            اطلاعات را بررسی کن تا سفارش آنلاین یا درخواست خرید عمده خود را
            نهایی کنی.
          </p>
        </div>

        <div className="mb-8 rounded-2xl border border-[#eae9e3] bg-white px-3 py-5 sm:px-8 sm:py-6">
          <CheckoutStepper
            currentStep={checkout.currentStep}
            onStepClick={checkout.goToStep}
          />
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_350px]">
          <section className="min-w-0 rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
            {checkout.error && (
              <p
                role="alert"
                className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
              >
                {checkout.error}
              </p>
            )}

            {checkout.currentStep === 1 && (
              <CheckoutAddressStep
                addresses={checkout.addresses}
                selectedAddressId={checkout.selectedAddressId}
                requiresAddress={checkout.requiresAddress}
                isLoading={checkout.isAddressesLoading}
                onChange={checkout.selectAddress}
                onContinue={checkout.continueFromAddress}
              />
            )}

            {checkout.currentStep === 2 && (
              <CheckoutPaymentStep
                address={checkout.selectedAddress}
                hasOnlineItems={checkout.effectiveHasOnlineItems}
                hasBulkItems={checkout.effectiveHasBulkItems}
                orderNumber={checkout.submission?.order?.orderNumber ?? null}
                bulkRequestNumber={
                  checkout.submission?.bulkRequest?.requestNumber ?? null
                }
                submitLabel={
                  checkout.submission?.order &&
                  !checkout.submission.paymentCompleted
                    ? "تلاش مجدد پرداخت"
                    : "ثبت سفارش و ادامه پرداخت"
                }
                isSubmitting={checkout.isSubmitting}
                onBack={() => checkout.goToStep(1)}
                onSubmit={handleSubmit}
              />
            )}
          </section>

          <div className="space-y-4 lg:sticky lg:top-5">
            <CheckoutOrderSummary
              items={checkout.submission?.cartSnapshot ?? checkout.cartItems}
            />

            <div className="flex items-start gap-3 rounded-2xl bg-[#edf4e9] p-4">
              <ShieldCheck
                size={21}
                className="mt-0.5 shrink-0 text-[#123f35]"
              />

              <p className="text-xs leading-6 text-[#4f6353]">
                پرداخت آنلاین در این مرحله آزمایشی است. مبلغ درخواست خرید عمده
                خارج از سایت پرداخت می‌شود و رسید آن از بخش جزئیات درخواست قابل
                ثبت خواهد بود.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
