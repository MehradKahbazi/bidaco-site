import { FileImage, Hash } from "lucide-react";

import type { CustomerBulkOrderPaymentEvidence } from "../types/bulk-order-request.types";

type Props = {
  evidence: CustomerBulkOrderPaymentEvidence;
  mediaBaseUrl: string;
};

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
 * Resolves a stored media path to its public image URL.
 *
 * @param path - Relative media path.
 * @param mediaBaseUrl - Public static media base URL.
 * @returns Receipt image URL.
 */
function getReceiptUrl(path: string, mediaBaseUrl: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  if (!mediaBaseUrl) return path;

  return new URL(
    path.replace(/^\/+/, "").replace(/^static\//, ""),
    mediaBaseUrl,
  ).toString();
}

/**
 * Displays one payment evidence record submitted by the customer or admin.
 *
 * @param props - Evidence and media URL.
 * @returns Payment evidence card.
 */
export default function BulkOrderPaymentEvidenceItem({
  evidence,
  mediaBaseUrl,
}: Props) {
  const statusText =
    evidence.status === "VERIFIED"
      ? "تأیید شده"
      : evidence.status === "REJECTED"
        ? "رد شده"
        : "در انتظار بررسی";

  const statusStyle =
    evidence.status === "VERIFIED"
      ? "bg-emerald-50 text-emerald-700"
      : evidence.status === "REJECTED"
        ? "bg-red-50 text-red-700"
        : "bg-amber-50 text-amber-700";

  const receiptUrl = evidence.receiptMedia?.path
    ? getReceiptUrl(evidence.receiptMedia.path, mediaBaseUrl)
    : "";

  return (
    <article className="rounded-xl border border-[#eae9e3] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-gray-800">
          مدرک پرداخت #{new Intl.NumberFormat("fa-IR").format(evidence.id)}
        </p>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle}`}
        >
          {statusText}
        </span>
      </div>

      <p className="mt-2 text-xs text-gray-400">
        {evidence.source === "CUSTOMER"
          ? "ثبت‌شده توسط شما"
          : "ثبت‌شده توسط پشتیبانی"}{" "}
        · {formatDate(evidence.createdAt)}
      </p>

      {evidence.trackingNumber && (
        <div className="mt-3 flex items-center gap-2 text-sm text-gray-700">
          <Hash size={15} className="text-gray-400" />
          <span>شماره پیگیری:</span>
          <b dir="ltr">{evidence.trackingNumber}</b>
        </div>
      )}

      {evidence.description && (
        <p className="mt-3 whitespace-pre-wrap rounded-lg bg-[#fafbf8] p-3 text-sm leading-6 text-gray-600">
          {evidence.description}
        </p>
      )}

      {receiptUrl && (
        <a
          href={receiptUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-3 rounded-lg border border-[#eae9e3] p-2 text-sm text-[#315b3d]"
        >
          <FileImage size={18} />
          مشاهده تصویر رسید
        </a>
      )}

      {evidence.reviewNote && (
        <div className="mt-3 rounded-lg bg-[#f7f8f5] p-3">
          <p className="text-xs font-semibold text-gray-500">توضیح بررسی</p>
          <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-gray-700">
            {evidence.reviewNote}
          </p>
        </div>
      )}

      {evidence.reviewedAt && (
        <p className="mt-2 text-xs text-gray-400">
          تاریخ بررسی: {formatDate(evidence.reviewedAt)}
        </p>
      )}
    </article>
  );
}
