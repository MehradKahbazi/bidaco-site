import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

import type { CheckoutSubmission } from "@/features/checkout/hooks/useCheckout";

/**
 * Props accepted by the checkout success component.
 */
interface CheckoutSuccessProps {
  /** Successful checkout operations retained by the checkout hook. */
  submission: CheckoutSubmission;

  /** Callback used to start a new checkout attempt. */
  onRestart: () => void;
}

/**
 * Displays the identifiers and final status of completed checkout operations.
 *
 * @param props - Component properties.
 * @returns Checkout completion interface.
 */
export default function CheckoutSuccess({
  submission,
  onRestart,
}: CheckoutSuccessProps) {
  return (
    <main dir="rtl" className="min-h-[70vh] bg-[#fffefb] px-4 py-12">
      <div className="mx-auto max-w-xl rounded-3xl border border-[#dce8d9] bg-white p-6 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#edf4e9] text-[#123f35]">
          <CheckCircle2 size={34} />
        </div>

        <h1 className="mt-5 text-2xl font-bold text-[#123f35]">
          فرایند ثبت سفارش تکمیل شد
        </h1>

        <p className="mt-3 text-sm leading-7 text-[#777970]">
          نتیجه عملیات ثبت سفارش و درخواست عمده در ادامه آمده است.
        </p>

        <div className="mt-6 space-y-3 text-right">
          {submission.order && (
            <div className="rounded-xl border border-[#eae9e3] p-4">
              <p className="text-xs text-[#777970]">شماره سفارش آنلاین</p>
              <p className="mt-1 font-semibold text-[#123f35]">
                {submission.order.orderNumber}
              </p>
              <p className="mt-2 text-xs text-[#4f6353]">
                پرداخت آزمایشی با موفقیت انجام شد.
              </p>
            </div>
          )}

          {submission.bulkRequest && (
            <div className="rounded-xl border border-[#eae9e3] p-4">
              <p className="text-xs text-[#777970]">شماره درخواست خرید عمده</p>
              <p className="mt-1 font-semibold text-[#123f35]">
                {submission.bulkRequest.requestNumber}
              </p>
              <p className="mt-2 text-xs leading-6 text-[#4f6353]">
                پرداخت این درخواست خارج از سایت انجام می‌شود. برای پیگیری و ثبت
                رسید پرداخت می‌توانی به جزئیات درخواست مراجعه کنی.
              </p>
            </div>
          )}
        </div>

        {submission.order && (
          <Link
            href={`/account/orders/${submission.order.id}`}
            className="mt-6 flex min-h-12 items-center justify-center rounded-xl border border-[#123f35] px-6 text-sm font-semibold text-[#123f35] transition-colors hover:bg-[#edf4e9]"
          >
            مشاهده جزئیات سفارش
          </Link>
        )}

        <button
          type="button"
          onClick={onRestart}
          className="mt-3 min-h-12 w-full rounded-xl bg-[#123f35] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548]"
        >
          بازگشت به فروشگاه
        </button>
      </div>
    </main>
  );
}
