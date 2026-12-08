"use client";

import { useState } from "react";
import { CheckCircle2, Clock3, CreditCard, Package } from "lucide-react";

import type { UserAddress } from "@/features/account/types/address.types";

/**
 * Props accepted by the checkout review and payment step.
 */
type CheckoutPaymentStepProps = {
  /** Selected delivery address for the checkout. */
  address: UserAddress | null;

  /** Determines whether the cart contains online-eligible items. */
  hasOnlineItems: boolean;

  /** Determines whether the cart contains bulk request items. */
  hasBulkItems: boolean;

  /** Created online order number, when available. */
  orderNumber: string | null;

  /** Created bulk request number, when available. */
  bulkRequestNumber: string | null;

  /** Indicates whether online payment has been completed. */
  paymentCompleted: boolean;

  /** Label displayed on the final submission button. */
  submitLabel: string;

  /** Indicates whether a checkout operation is in progress. */
  isSubmitting: boolean;

  /** Called when the customer returns to the previous step. */
  onBack: () => void;

  /** Called when the customer confirms and submits checkout. */
  onSubmit: () => void;
};

/**
 * Displays the final checkout review and operation statuses.
 *
 * @param props - Checkout review component properties.
 * @returns Final checkout review step.
 *
 * @remarks
 * A delivery address is required for both online orders and bulk requests.
 * Online payment and bulk request registration are tracked independently.
 * Bulk request payment is handled outside the website.
 */
export default function CheckoutPaymentStep({
  address,
  hasOnlineItems,
  hasBulkItems,
  orderNumber,
  bulkRequestNumber,
  paymentCompleted,
  submitLabel,
  isSubmitting,
  onBack,
  onSubmit,
}: CheckoutPaymentStepProps) {
  const [showConfirmation, setShowConfirmation] = useState(false);

  const hasCheckoutItems = hasOnlineItems || hasBulkItems;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-[#123f35]">
          بازبینی و ثبت نهایی
        </h2>

        <p className="mt-1 text-sm leading-6 text-[#777970]">
          جزئیات سفارش آنلاین، درخواست خرید عمده و اطلاعات تحویل را بررسی کن.
        </p>
      </div>

      {hasCheckoutItems && address && (
        <section className="rounded-2xl border border-[#eae9e3] p-4">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={19} className="text-[#123f35]" />

            <h3 className="font-bold text-[#303b32]">آدرس تحویل</h3>
          </div>

          <p className="mt-3 text-sm font-medium text-[#303b32]">
            {address.recipientName} - {address.mobile}
          </p>

          <p className="mt-1 text-sm leading-7 text-[#62675f]">
            {address.province}، {address.city}، {address.address}
          </p>

          <p className="mt-1 text-xs text-[#777970]">
            کد پستی: {address.postalCode}
          </p>
        </section>
      )}

      <div className="space-y-3">
        {hasOnlineItems && (
          <section className="rounded-2xl border border-[#dce8d9] bg-[#f8fbf6] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CreditCard size={20} className="text-[#123f35]" />

                <h3 className="font-bold text-[#303b32]">سفارش آنلاین</h3>
              </div>

              {paymentCompleted ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#edf4e9] px-2.5 py-1 text-xs font-medium text-[#365746]">
                  <CheckCircle2 size={14} />
                  پرداخت موفق
                </span>
              ) : orderNumber ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#fff3df] px-2.5 py-1 text-xs font-medium text-[#8a5a18]">
                  <Clock3 size={14} />
                  در انتظار پرداخت
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#f0f0eb] px-2.5 py-1 text-xs font-medium text-[#777970]">
                  <Clock3 size={14} />
                  در انتظار ثبت
                </span>
              )}
            </div>

            <p className="mt-3 text-sm leading-7 text-[#62675f]">
              سفارش از طریق درگاه آزمایشی پرداخت می‌شود. این مرحله فقط برای تست
              اتصال به سرویس پرداخت است و به درگاه بانکی واقعی متصل نیست.
            </p>

            {orderNumber && (
              <p className="mt-2 text-xs font-semibold text-[#365746]">
                شماره سفارش ثبت‌شده: {orderNumber}
              </p>
            )}

            {orderNumber && !paymentCompleted && (
              <p className="mt-2 text-xs leading-6 text-[#8a5a18]">
                سفارش قبلاً ثبت شده است. در تلاش بعدی، سفارش جدیدی ایجاد نمی‌شود
                و فقط عملیات پرداخت ادامه پیدا می‌کند.
              </p>
            )}
          </section>
        )}

        {hasBulkItems && (
          <section className="rounded-2xl border border-[#eadfc9] bg-[#fffaf1] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Package size={20} className="text-[#8a5a18]" />

                <h3 className="font-bold text-[#5f4827]">درخواست خرید عمده</h3>
              </div>

              {bulkRequestNumber ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#edf4e9] px-2.5 py-1 text-xs font-medium text-[#365746]">
                  <CheckCircle2 size={14} />
                  درخواست ثبت شده
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#fff3df] px-2.5 py-1 text-xs font-medium text-[#8a5a18]">
                  <Clock3 size={14} />
                  در انتظار ثبت
                </span>
              )}
            </div>

            <p className="mt-3 text-sm leading-7 text-[#76664e]">
              درخواست عمده به‌صورت جداگانه ثبت می‌شود. پرداخت آن خارج از سایت و
              پس از هماهنگی با مجموعه بیداکو انجام خواهد شد. پس از پرداخت،
              می‌توانی رسید یا شماره پیگیری را از صفحه جزئیات درخواست ثبت کنی.
            </p>

            {bulkRequestNumber && (
              <p className="mt-2 text-xs font-semibold text-[#8a5a18]">
                شماره درخواست عمده: {bulkRequestNumber}
              </p>
            )}

            {bulkRequestNumber && (
              <p className="mt-2 text-xs leading-6 text-[#76664e]">
                ثبت درخواست به معنی تأیید پرداخت آن نیست. وضعیت پرداخت از صفحه
                جزئیات درخواست قابل پیگیری است.
              </p>
            )}
          </section>
        )}
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-[#f8f8f4] p-3">
        <input
          type="checkbox"
          checked={showConfirmation}
          onChange={(event) => setShowConfirmation(event.target.checked)}
          className="mt-1 size-4 accent-[#123f35]"
        />

        <span className="text-sm leading-6 text-[#62675f]">
          اطلاعات سفارش، درخواست خرید عمده و آدرس تحویل را بررسی کرده‌ام و تأیید
          می‌کنم.
        </span>
      </label>

      <div className="flex flex-col-reverse gap-3 border-t border-[#eae9e3] pt-5 sm:flex-row sm:justify-between">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onBack}
          className="min-h-12 rounded-xl border border-[#e3e4dc] px-6 text-sm font-semibold text-[#123f35] transition-colors hover:bg-[#f8f8f4] disabled:cursor-not-allowed disabled:opacity-50"
        >
          بازگشت
        </button>

        <button
          type="button"
          disabled={!showConfirmation || isSubmitting}
          onClick={onSubmit}
          className="min-h-12 rounded-xl bg-[#123f35] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {isSubmitting ? "در حال ثبت..." : submitLabel}
        </button>
      </div>
    </div>
  );
}
