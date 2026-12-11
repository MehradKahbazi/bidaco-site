"use client";

import { useState } from "react";
import {
  CalendarCheck,
  CheckCircle2,
  LoaderCircle,
  PackageCheck,
  PackageOpen,
  Truck,
  XCircle,
} from "lucide-react";

import { useCancelMyBulkOrderRequest } from "../hooks/bulk-order-requests.queries";

import type { CustomerBulkOrderRequest } from "../types/bulk-order-request.types";

type Props = {
  request: CustomerBulkOrderRequest;
};

/**
 * Formats an ISO timestamp using the Persian calendar and locale.
 *
 * @param value - ISO timestamp.
 * @returns Localized date and time or a fallback label.
 */
function formatDate(value: string | null): string {
  if (!value) {
    return "ثبت نشده";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "ثبت نشده";
  }

  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

/**
 * Displays shipment lifecycle information and customer cancellation controls.
 *
 * @param props - Customer-owned bulk order request.
 * @returns Shipment information and available lifecycle actions.
 *
 * @remarks
 * Customers can cancel requests only while awaiting payment.
 * Shipment and delivery information is displayed from the backend response.
 */
export default function BulkOrderRequestLifecyclePanel({ request }: Props) {
  const [confirmingCancellation, setConfirmingCancellation] = useState(false);

  const cancelRequest = useCancelMyBulkOrderRequest();

  const canCancel = request.status === "AWAITING_PAYMENT";

  /**
   * Cancels the current request after explicit customer confirmation.
   *
   * @returns Nothing.
   */
  function handleCancel(): void {
    if (!canCancel || cancelRequest.isPending) {
      return;
    }

    cancelRequest.mutate(request.id, {
      onSuccess: () => setConfirmingCancellation(false),
    });
  }

  const hasShipmentInformation =
    request.status === "SHIPPED" || request.status === "DELIVERED";

  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <Truck size={19} className="text-[#78936e]" />
        <h2 className="font-bold text-[#123f35]">وضعیت ارسال و تحویل</h2>
      </div>

      {request.status === "AWAITING_PAYMENT" && (
        <div className="mt-4 rounded-xl bg-amber-50 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-amber-800">
            <PackageOpen size={18} />
            درخواست در انتظار پرداخت است.
          </div>

          <p className="mt-2 text-xs leading-6 text-amber-700">
            پس از ثبت و بررسی اطلاعات پرداخت، درخواست شما وارد مرحله تأیید و
            آماده‌سازی ارسال می‌شود.
          </p>
        </div>
      )}

      {request.status === "PAYMENT_UNDER_REVIEW" && (
        <div className="mt-4 rounded-xl bg-blue-50 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-blue-800">
            <CalendarCheck size={18} />
            اطلاعات پرداخت در حال بررسی است.
          </div>

          <p className="mt-2 text-xs leading-6 text-blue-700">
            پس از تأیید پرداخت، مراحل آماده‌سازی و ارسال درخواست آغاز خواهد شد.
          </p>
        </div>
      )}

      {request.status === "CONFIRMED" && (
        <div className="mt-4 rounded-xl bg-emerald-50 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
            <CheckCircle2 size={18} />
            درخواست شما تأیید شده است.
          </div>

          <p className="mt-2 text-xs leading-6 text-emerald-700">
            درخواست تأیید شده و در انتظار ثبت اطلاعات ارسال است. پس از ارسال،
            شماره پیگیری و زمان ارسال در همین قسمت نمایش داده می‌شود.
          </p>
        </div>
      )}

      {hasShipmentInformation && (
        <div className="mt-4 space-y-4">
          <div className="rounded-xl border border-[#eae9e3] bg-[#fafbf8] p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#123f35]">
              <Truck size={18} />
              اطلاعات ارسال
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-gray-400">شماره پیگیری مرسوله</p>

                <p
                  className="mt-1 break-all text-sm font-bold text-gray-800"
                  dir="ltr"
                >
                  {request.trackingNumber || "ثبت نشده"}
                </p>
              </div>

              <div>
                <p className="text-xs text-gray-400">تاریخ ارسال</p>

                <p className="mt-1 text-sm font-medium text-gray-800">
                  {formatDate(request.shippedAt)}
                </p>
              </div>
            </div>
          </div>

          {request.status === "SHIPPED" && (
            <div className="rounded-xl bg-indigo-50 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-indigo-800">
                <PackageCheck size={18} />
                مرسوله ارسال شده است.
              </div>

              <p className="mt-2 text-xs leading-6 text-indigo-700">
                سفارش شما تحویل شرکت حمل‌ونقل شده است. می‌توانید با استفاده از
                شماره پیگیری بالا وضعیت مرسوله را دنبال کنید.
              </p>
            </div>
          )}

          {request.status === "DELIVERED" && (
            <div className="rounded-xl bg-green-50 p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-green-800">
                <CheckCircle2 size={18} />
                درخواست شما تحویل شده است.
              </div>

              <div className="mt-3">
                <p className="text-xs text-green-700">تاریخ تحویل</p>

                <p className="mt-1 text-sm font-semibold text-green-900">
                  {formatDate(request.deliveredAt)}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {request.status === "CANCELLED" && (
        <div className="mt-4 rounded-xl bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
            <XCircle size={18} />
            این درخواست توسط شما لغو شده است.
          </div>
        </div>
      )}

      {canCancel && (
        <div className="mt-5 border-t border-[#f0efe9] pt-5">
          {!confirmingCancellation ? (
            <button
              type="button"
              onClick={() => setConfirmingCancellation(true)}
              className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
            >
              <XCircle size={16} />
              لغو درخواست
            </button>
          ) : (
            <div className="rounded-xl border border-red-100 bg-red-50 p-4">
              <p className="text-sm font-semibold text-red-800">
                آیا از لغو این درخواست مطمئن هستید؟
              </p>

              <p className="mt-2 text-xs leading-6 text-red-700">
                با لغو درخواست، موجودی رزروشده آزاد می‌شود و این عملیات قابل
                بازگشت نیست.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={cancelRequest.isPending}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {cancelRequest.isPending ? (
                    <LoaderCircle size={16} className="animate-spin" />
                  ) : (
                    <XCircle size={16} />
                  )}
                  تأیید لغو درخواست
                </button>

                <button
                  type="button"
                  onClick={() => setConfirmingCancellation(false)}
                  disabled={cancelRequest.isPending}
                  className="min-h-10 rounded-lg border border-[#eae9e3] bg-white px-4 py-2 text-sm font-medium text-gray-600 disabled:opacity-50"
                >
                  انصراف
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {cancelRequest.error && (
        <p
          role="alert"
          className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm leading-6 text-red-700"
        >
          {cancelRequest.error.message}
        </p>
      )}
    </section>
  );
}
