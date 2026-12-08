import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock3,
  CreditCard,
  Package,
} from "lucide-react";

import type { CheckoutSubmission } from "@/features/checkout/hooks/useCheckout";

/**
 * Props accepted by the checkout success component.
 */
interface CheckoutSuccessProps {
  /** Successful checkout operations retained by the checkout hook. */
  submission: CheckoutSubmission;

  /** Callback used to return to the storefront. */
  onRestart: () => void;
}

/**
 * Displays the final result of online orders and bulk order requests.
 *
 * @param props - Component properties.
 * @returns Checkout completion interface.
 *
 * @remarks
 * Online payment and bulk request registration are displayed independently.
 * Bulk request payment is handled outside the website.
 */
export default function CheckoutSuccess({
  submission,
  onRestart,
}: CheckoutSuccessProps) {
  const hasOnlineOrder = Boolean(submission.order);
  const hasBulkRequest = Boolean(submission.bulkRequest);

  return (
    <main dir="rtl" className="min-h-[70vh] bg-[#fffefb] px-4 py-10 sm:py-14">
      <div className="mx-auto max-w-xl">
        <div className="rounded-3xl border border-[#dce8d9] bg-white p-5 shadow-sm sm:p-8">
          <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-[#edf4e9] text-[#123f35]">
            <CheckCircle2 size={36} />
          </div>

          <h1 className="mt-5 text-center text-xl font-bold text-[#123f35] sm:text-2xl">
            اطلاعات خرید با موفقیت ثبت شد
          </h1>

          <p className="mt-3 text-center text-sm leading-7 text-[#777970]">
            نتیجه سفارش آنلاین و درخواست خرید عمده را می‌توانی در ادامه مشاهده و
            پیگیری کنی.
          </p>

          <div className="mt-8 space-y-4">
            {hasOnlineOrder && submission.order && (
              <section className="rounded-2xl border border-[#dce8d9] p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
                    <CreditCard size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2 className="font-bold text-[#123f35]">سفارش آنلاین</h2>

                    <p className="mt-1 text-xs leading-6 text-[#777970]">
                      شماره سفارش
                    </p>

                    <p className="font-semibold text-[#303b32]">
                      {submission.order.orderNumber}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#edf4e9] px-2.5 py-1 text-xs font-medium text-[#365746]">
                    <CheckCircle2 size={14} />
                    پرداخت موفق
                  </span>
                </div>

                <p className="mt-4 text-sm leading-7 text-[#62675f]">
                  پرداخت آنلاین سفارش با موفقیت انجام شده است. برای مشاهده وضعیت
                  و جزئیات سفارش می‌توانی از لینک زیر استفاده کنی.
                </p>

                <Link
                  href={`/account/orders/${submission.order.id}`}
                  className="mt-4 flex min-h-11 items-center justify-between rounded-xl border border-[#dce8d9] px-4 text-sm font-semibold text-[#123f35] transition-colors hover:bg-[#f8fbf6]"
                >
                  مشاهده جزئیات سفارش
                  <ArrowLeft size={17} />
                </Link>
              </section>
            )}

            {hasBulkRequest && submission.bulkRequest && (
              <section className="rounded-2xl border border-[#eadfc9] p-4 sm:p-5">
                <div className="flex items-start gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#fff3df] text-[#8a5a18]">
                    <Package size={22} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h2 className="font-bold text-[#5f4827]">
                      درخواست خرید عمده
                    </h2>

                    <p className="mt-1 text-xs leading-6 text-[#777970]">
                      شماره درخواست
                    </p>

                    <p className="font-semibold text-[#303b32]">
                      {submission.bulkRequest.requestNumber}
                    </p>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#fff3df] px-2.5 py-1 text-xs font-medium text-[#8a5a18]">
                    <Clock3 size={14} />
                    در انتظار پرداخت
                  </span>
                </div>

                <p className="mt-4 text-sm leading-7 text-[#76664e]">
                  درخواست خرید عمده ثبت شده است. پرداخت این درخواست خارج از سایت
                  و پس از هماهنگی با مجموعه بیداکو انجام می‌شود. پس از پرداخت
                  می‌توانی تصویر رسید یا شماره پیگیری را در صفحه جزئیات درخواست
                  ثبت کنی.
                </p>

                <Link
                  href={`/account/bulk-order-requests/${submission.bulkRequest.id}`}
                  className="mt-4 flex min-h-11 items-center justify-between rounded-xl border border-[#eadfc9] px-4 text-sm font-semibold text-[#8a5a18] transition-colors hover:bg-[#fffaf1]"
                >
                  مشاهده و پیگیری درخواست عمده
                  <ArrowLeft size={17} />
                </Link>
              </section>
            )}
          </div>

          {!hasOnlineOrder && !hasBulkRequest && (
            <p
              role="alert"
              className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-7 text-red-700"
            >
              اطلاعاتی برای نمایش نتیجه Checkout وجود ندارد.
            </p>
          )}

          <button
            type="button"
            onClick={onRestart}
            className="mt-6 min-h-12 w-full rounded-xl bg-[#123f35] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#1b5548]"
          >
            بازگشت به فروشگاه
          </button>
        </div>
      </div>
    </main>
  );
}
