"use client";

import { useRouter } from "next/navigation";
import { ShieldCheck, ShoppingBag, Package } from "lucide-react";

import CheckoutAddressStep from "@/features/checkout/components/CheckoutAddressStep";
import CheckoutOrderSummary from "@/features/checkout/components/CheckoutOrderSummary";
import CheckoutPaymentStep from "@/features/checkout/components/CheckoutPaymentStep";
import CheckoutShippingStep from "@/features/checkout/components/CheckoutShippingStep";
import CheckoutStepper from "@/features/checkout/components/CheckoutStepper";
import CheckoutSuccess from "@/features/checkout/components/CheckoutSuccess";

import { useCheckout } from "@/features/checkout/hooks/useCheckout";

/**
 * Renders the complete checkout experience.
 *
 * @returns Checkout page content, including purchase mode selection,
 * address, shipping, review, submission, recovery, and completion states.
 *
 * @remarks
 * The customer can choose between the default split checkout mode and
 * an all-bulk request when at least one cart line exceeds its online
 * purchase quantity limit.
 *
 * Online order creation, bulk request registration, and online payment
 * are independent operations with separately tracked completion states.
 * A persisted submission can be resumed without requiring the cart and
 * address queries to succeed again.
 */
export default function CheckoutPageContent() {
  const router = useRouter();
  const checkout = useCheckout();

  /**
   * Determines whether a previous checkout submission can be resumed.
   *
   * @returns True when a submission snapshot is available.
   */
  const canResumeSubmission = Boolean(checkout.submission);

  /**
   * Prevents changing the purchase mode after submission has started.
   */
  const isPurchaseModeLocked =
    Boolean(checkout.submission) || checkout.isSubmitting;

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
   * Clears the previous checkout session and returns to the storefront.
   *
   * @returns Nothing.
   */
  function handleRestart(): void {
    checkout.resetCheckout();
    router.push("/");
  }

  /**
   * Determines which operation should be retried next.
   *
   * @returns The appropriate submission button label.
   */
  function getSubmitLabel(): string {
    const submission = checkout.submission;

    const bulkRequestPending =
      checkout.effectiveHasBulkItems && !submission?.bulkRequest;

    const paymentPending =
      checkout.effectiveHasOnlineItems &&
      Boolean(submission?.order) &&
      !submission?.paymentCompleted;

    if (bulkRequestPending && submission?.order) {
      return "تلاش مجدد ثبت درخواست عمده";
    }

    if (paymentPending && !bulkRequestPending) {
      return "تلاش مجدد پرداخت";
    }

    if (bulkRequestPending && !checkout.effectiveHasOnlineItems) {
      return "ثبت درخواست خرید عمده";
    }

    return "ثبت سفارش و ادامه پرداخت";
  }

  if (checkout.isRestoring) {
    return (
      <main
        dir="rtl"
        className="flex min-h-[60vh] items-center justify-center bg-[#fffefb] px-4"
      >
        <p className="text-sm text-[#777970]">
          در حال بازیابی فرایند تسویه‌حساب...
        </p>
      </main>
    );
  }

  if (checkout.isComplete && checkout.submission) {
    return (
      <CheckoutSuccess
        submission={checkout.submission}
        onRestart={handleRestart}
      />
    );
  }

  if (
    !canResumeSubmission &&
    (checkout.isCartLoading || checkout.isAddressesLoading)
  ) {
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

  if (!canResumeSubmission && (checkout.cartError || checkout.addressesError)) {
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
            className="mt-5 min-h-11 rounded-xl bg-[#123f35] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548]"
          >
            تلاش مجدد
          </button>
        </div>
      </main>
    );
  }

  if (checkout.effectiveItems.length === 0) {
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
            className="mt-5 min-h-11 rounded-xl bg-[#123f35] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548]"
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
            روش خرید موردنظرت را انتخاب کن و اطلاعات لازم را برای نهایی‌کردن
            سفارش ثبت کن.
          </p>
        </div>

        {/* Purchase mode selection */}
        <section
          aria-labelledby="checkout-purchase-mode-title"
          className="mb-8 rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6"
        >
          <div className="mb-5">
            <h2
              id="checkout-purchase-mode-title"
              className="text-base font-bold text-[#123f35]"
            >
              روش خرید
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#777970]">
              می‌توانی اقلام واجد شرایط را به‌صورت آنلاین و سایر اقلام را
              به‌صورت درخواست عمده ثبت کنی؛ یا کل سبد را به درخواست خرید عمده
              تبدیل کنی.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <button
              type="button"
              disabled={isPurchaseModeLocked}
              aria-pressed={checkout.purchaseMode === "SPLIT"}
              onClick={() => checkout.selectPurchaseMode("SPLIT")}
              className={`flex min-h-28 items-start gap-3 rounded-xl border p-4 text-right transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                checkout.purchaseMode === "SPLIT"
                  ? "border-[#123f35] bg-[#edf4e9]"
                  : "border-[#eae9e3] bg-white hover:border-[#9ba99d]"
              }`}
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#123f35]">
                <ShoppingBag size={21} />
              </span>

              <span className="min-w-0">
                <span className="block text-sm font-bold text-[#123f35]">
                  خرید ترکیبی (SPLIT)
                </span>

                <span className="mt-2 block text-xs leading-6 text-[#777970]">
                  اقلام زیر سقف خرید آنلاین، سفارش آنلاین می‌شوند و اقلام بیشتر
                  از سقف، درخواست خرید عمده خواهند بود.
                </span>
              </span>
            </button>

            {checkout.hasBulkEligibleItems && (
              <button
                type="button"
                disabled={isPurchaseModeLocked}
                aria-pressed={checkout.purchaseMode === "ALL_BULK"}
                onClick={() => checkout.selectPurchaseMode("ALL_BULK")}
                className={`flex min-h-28 items-start gap-3 rounded-xl border p-4 text-right transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${
                  checkout.purchaseMode === "ALL_BULK"
                    ? "border-[#123f35] bg-[#edf4e9]"
                    : "border-[#eae9e3] bg-white hover:border-[#9ba99d]"
                }`}
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#123f35]">
                  <Package size={21} />
                </span>

                <span className="min-w-0">
                  <span className="block text-sm font-bold text-[#123f35]">
                    خرید عمده کل سبد (ALL_BULK)
                  </span>

                  <span className="mt-2 block text-xs leading-6 text-[#777970]">
                    تمام اقلام سبد به‌صورت یک درخواست خرید عمده ثبت می‌شوند و
                    پرداخت آن خارج از سایت انجام خواهد شد.
                  </span>
                </span>
              </button>
            )}
          </div>

          {isPurchaseModeLocked && (
            <p className="mt-4 text-xs leading-6 text-[#777970]">
              پس از شروع ثبت سفارش، امکان تغییر روش خرید وجود ندارد.
            </p>
          )}
        </section>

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
                isLoading={checkout.isAddressesLoading}
                onChange={checkout.selectAddress}
                onContinue={checkout.continueFromAddress}
              />
            )}

            {checkout.currentStep === 2 && (
              <>
                {checkout.shippingMethodsError && (
                  <div className="mb-5 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm leading-6 text-red-700">
                      دریافت روش‌های ارسال با خطا مواجه شد. برای ادامه دوباره
                      تلاش کن.
                    </p>

                    <button
                      type="button"
                      disabled={checkout.isShippingMethodsLoading}
                      onClick={() => void checkout.refreshCheckoutData()}
                      className="min-h-10 shrink-0 rounded-lg bg-[#123f35] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {checkout.isShippingMethodsLoading
                        ? "در حال دریافت..."
                        : "تلاش مجدد"}
                    </button>
                  </div>
                )}

                <CheckoutShippingStep
                  methods={checkout.shippingMethods}
                  value={checkout.selectedShippingMethodId}
                  isLoading={checkout.isShippingMethodsLoading}
                  error={
                    checkout.shippingMethodsError
                      ? "دریافت روش‌های ارسال با خطا مواجه شد. لطفاً دوباره تلاش کن."
                      : null
                  }
                  onChange={checkout.selectShippingMethod}
                  onBack={() => checkout.goToStep(1)}
                  onContinue={checkout.continueFromShipping}
                />
              </>
            )}

            {checkout.currentStep === 3 && (
              <CheckoutPaymentStep
                key={[
                  checkout.selectedAddressId ?? "no-address",
                  checkout.selectedShippingMethodId ?? "no-shipping",
                  checkout.purchaseMode,
                  checkout.submission?.order?.id ?? "no-order",
                  checkout.submission?.bulkRequest?.id ?? "no-bulk",
                ].join(":")}
                address={checkout.selectedAddress}
                hasOnlineItems={checkout.effectiveHasOnlineItems}
                hasBulkItems={checkout.effectiveHasBulkItems}
                orderNumber={checkout.submission?.order?.orderNumber ?? null}
                bulkRequestNumber={
                  checkout.submission?.bulkRequest?.requestNumber ?? null
                }
                paymentCompleted={
                  checkout.submission?.paymentCompleted ?? false
                }
                submitLabel={getSubmitLabel()}
                isSubmitting={checkout.isSubmitting}
                onBack={() => checkout.goToStep(2)}
                onSubmit={handleSubmit}
              />
            )}
          </section>

          <div className="space-y-4 lg:sticky lg:top-5">
            <CheckoutOrderSummary
              items={checkout.effectiveItems}
              shippingMethod={checkout.selectedShippingMethod}
              purchaseMode={checkout.purchaseMode}
              couponCode={checkout.couponCode}
              couponPreview={checkout.couponPreview}
              isValidatingCoupon={checkout.isValidatingCoupon}
              isCouponDisabled={
                checkout.isSubmitting ||
                Boolean(checkout.submission) ||
                !checkout.effectiveHasOnlineItems ||
                checkout.purchaseMode === "ALL_BULK"
              }
              onApplyCoupon={checkout.applyCoupon}
              onRemoveCoupon={checkout.removeCoupon}
            />

            <div className="flex items-start gap-3 rounded-2xl bg-[#edf4e9] p-4">
              <ShieldCheck
                size={21}
                className="mt-0.5 shrink-0 text-[#123f35]"
              />

              <p className="text-xs leading-6 text-[#4f6353]">
                پرداخت آنلاین سفارش از طریق درگاه انجام می‌شود. مبلغ درخواست
                خرید عمده خارج از سایت پرداخت خواهد شد و اطلاعات پرداخت آن از
                صفحه پیگیری درخواست قابل ثبت است.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
