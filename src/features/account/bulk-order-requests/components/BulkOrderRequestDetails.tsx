"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  LoaderCircle,
  Package,
  ReceiptText,
} from "lucide-react";

import { useMyBulkOrderRequest } from "../hooks/bulk-order-requests.queries";
import BulkOrderDeliveryInfo from "@/features/bulk-order-requests/components/BulkOrderDeliveryInfo";
import BulkOrderPaymentEvidenceForm from "./BulkOrderPaymentEvidenceForm";
import BulkOrderPaymentEvidenceItem from "./BulkOrderPaymentEvidenceItem";
import BulkOrderRequestStatusBadge from "./BulkOrderRequestStatusBadge";
import BulkOrderRequestLifecyclePanel from "./BulkOrderRequestLifecyclePanel";

type Props = {
  requestId: number;
  mediaBaseUrl: string;
};

/**
 * Formats an integer amount stored as a decimal string.
 *
 * @param value - Monetary amount.
 * @returns Localized amount in toman.
 */
function formatPrice(value: string): string {
  try {
    return `${new Intl.NumberFormat("fa-IR").format(BigInt(value))} تومان`;
  } catch {
    return `${value} تومان`;
  }
}

/**
 * Formats an ISO timestamp using Persian locale.
 *
 * @param value - ISO timestamp.
 * @returns Localized date and time.
 */
function formatDate(value: string): string {
  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(value));
}

/**
 * Renders the complete customer-facing bulk order detail and payment workflow.
 *
 * @param props - Request identifier and public media URL.
 * @returns Bulk order request details.
 */
export default function BulkOrderRequestDetails({
  requestId,
  mediaBaseUrl,
}: Props) {
  const query = useMyBulkOrderRequest(requestId);
  const [showEvidenceForm, setShowEvidenceForm] = useState(false);

  if (query.isPending) {
    return (
      <div className="flex min-h-56 items-center justify-center gap-2 text-sm text-gray-500">
        <LoaderCircle className="animate-spin" size={20} />
        در حال دریافت جزئیات درخواست...
      </div>
    );
  }

  if (query.isError || !query.data) {
    return (
      <section className="rounded-2xl border border-[#eae9e3] bg-white p-6 text-center">
        <p className="text-sm text-red-600">
          {query.error?.message ?? "درخواست موردنظر پیدا نشد."}
        </p>

        <Link
          href="/account/bulk-order-requests"
          className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#123f35]"
        >
          <ArrowRight size={16} />
          بازگشت به درخواست‌ها
        </Link>
      </section>
    );
  }

  const request = query.data;

  const canSubmitEvidence =
    request.status === "AWAITING_PAYMENT" ||
    request.status === "PAYMENT_UNDER_REVIEW";

  return (
    <div className="space-y-5">
      <Link
        href="/account/bulk-order-requests"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-[#123f35]"
      >
        <ArrowRight size={16} />
        بازگشت به درخواست‌های عمده
      </Link>

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-xs text-gray-400">شماره درخواست عمده</p>
            <h2 className="mt-1 text-lg font-bold text-[#123f35]" dir="ltr">
              {request.requestNumber}
            </h2>
          </div>

          <BulkOrderRequestStatusBadge status={request.status} />
        </div>

        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#f0efe9] pt-4 text-sm text-gray-600">
          <span className="inline-flex items-center gap-2">
            <CalendarDays size={16} className="text-gray-400" />
            {formatDate(request.createdAt)}
          </span>

          <span className="inline-flex items-center gap-2">
            <ReceiptText size={16} className="text-gray-400" />
            مبلغ کل:
            <b className="text-[#123f35]">{formatPrice(request.subtotal)}</b>
          </span>
        </div>

        {request.customerNote && (
          <p className="mt-4 rounded-xl bg-[#fafbf8] p-3 text-sm leading-6 text-gray-600">
            یادداشت شما: {request.customerNote}
          </p>
        )}

        {request.rejectionReason && (
          <div className="mt-4 rounded-xl bg-red-50 p-3">
            <p className="text-sm font-semibold text-red-700">
              دلیل رد درخواست
            </p>
            <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-red-700">
              {request.rejectionReason}
            </p>
          </div>
        )}
      </section>

      <BulkOrderDeliveryInfo
        address={request.address}
        shippingMethod={request.shippingMethod}
      />
      <BulkOrderRequestLifecyclePanel request={request} />

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <Package size={18} className="text-[#78936e]" />
          <h2 className="font-bold text-[#123f35]">اقلام درخواست</h2>
        </div>

        <div className="space-y-3">
          {request.items.map((item) => (
            <article
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#fafbf8] p-4"
            >
              <div className="min-w-0 flex-1">
                <h3 className="font-semibold text-gray-800">
                  {item.productName}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {item.variantTitle || item.sku} · کد کالا:{" "}
                  <span dir="ltr">{item.sku}</span>
                </p>

                <p className="mt-2 text-xs text-gray-500">
                  {new Intl.NumberFormat("fa-IR").format(item.quantity)} عدد ×{" "}
                  {formatPrice(item.unitPrice)}
                </p>
              </div>

              <p className="text-sm font-bold text-[#123f35]">
                {formatPrice(item.totalPrice)}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[#f0efe9] pt-4">
          <span className="text-sm font-semibold text-gray-600">جمع کل</span>
          <strong className="text-lg text-[#123f35]">
            {formatPrice(request.subtotal)}
          </strong>
        </div>
      </section>

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-center gap-2">
          <ReceiptText size={18} className="text-[#78936e]" />
          <h2 className="font-bold text-[#123f35]">مدارک پرداخت</h2>
        </div>

        {request.paymentEvidences.length > 0 ? (
          <div className="space-y-3">
            {request.paymentEvidences.map((evidence) => (
              <BulkOrderPaymentEvidenceItem
                key={evidence.id}
                evidence={evidence}
                mediaBaseUrl={mediaBaseUrl}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-xl bg-[#fafbf8] p-4 text-sm text-gray-500">
            هنوز مدرکی برای پرداخت ثبت نشده است.
          </p>
        )}

        {canSubmitEvidence && (
          <button
            type="button"
            onClick={() => setShowEvidenceForm((current) => !current)}
            className="mt-4 rounded-xl bg-[#edf4e9] px-4 py-2.5 text-sm font-semibold text-[#123f35] hover:bg-[#dce8d6]"
          >
            {showEvidenceForm ? "بستن فرم ثبت پرداخت" : "ثبت اطلاعات پرداخت"}
          </button>
        )}
      </section>

      {showEvidenceForm && canSubmitEvidence && (
        <BulkOrderPaymentEvidenceForm requestId={request.id} />
      )}

      {request.status === "CONFIRMED" && (
        <p className="rounded-xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-800">
          درخواست عمده شما تأیید شده است. برای هماهنگی مراحل بعدی با شما تماس
          گرفته خواهد شد.
        </p>
      )}
    </div>
  );
}
