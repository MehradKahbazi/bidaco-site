"use client";

import {
  CheckCircle2,
  Clock3,
  FileImage,
  Hash,
  LoaderCircle,
  ShieldCheck,
  UserRound,
  XCircle,
} from "lucide-react";

import type { BulkOrderRequestPaymentEvidence } from "../types/bulk-order-request.types";
import {
  formatBulkOrderDate,
  getPaymentEvidenceStatusClasses,
  getPaymentEvidenceStatusLabel,
} from "../utils/bulk-order-request.utils";
import BulkOrderEvidenceInfo from "./BulkOrderEvidenceInfo";

type BulkOrderPaymentEvidenceCardProps = {
  evidence: BulkOrderRequestPaymentEvidence;
  mediaBaseUrl: string;
  reviewing: boolean;
  canReviewEvidence: boolean;
  onReview: (evidenceId: number, status: "VERIFIED" | "REJECTED") => void;
};

/**
 * Resolves a stored media path to its public image URL.
 *
 * @param path - Relative media path or absolute URL.
 * @param mediaBaseUrl - Public backend static directory URL.
 * @returns Resolved receipt image URL.
 */
function getReceiptImageUrl(path: string, mediaBaseUrl: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  if (!mediaBaseUrl) {
    return path;
  }

  const normalizedPath = path.replace(/^\/+/, "").replace(/^static\//, "");

  return new URL(normalizedPath, mediaBaseUrl).toString();
}

/**
 * Displays payment evidence and its independent review controls.
 *
 * @param props - Evidence record, media URL, and review handlers.
 * @returns Payment evidence card.
 *
 * @remarks
 * Only PENDING evidence can be reviewed.
 * Reviewing evidence does not confirm the parent request.
 * Submitter and reviewer information are displayed independently.
 */
export default function BulkOrderPaymentEvidenceCard({
  evidence,
  mediaBaseUrl,
  reviewing,
  onReview,
  canReviewEvidence,
}: BulkOrderPaymentEvidenceCardProps) {
  const canReview = canReviewEvidence && evidence.status === "PENDING";

  const receiptUrl = evidence.receiptMedia?.path
    ? getReceiptImageUrl(evidence.receiptMedia.path, mediaBaseUrl)
    : "";

  const submitterName = [
    evidence.submittedBy?.firstName,
    evidence.submittedBy?.lastName,
  ]
    .filter(Boolean)
    .join(" ")
    .trim();

  const submitterLabel =
    submitterName ||
    (evidence.submittedBy?.id
      ? `کاربر ${evidence.submittedBy.id.toLocaleString("fa-IR")}`
      : "نامشخص");

  const reviewerName = [
    evidence.reviewedBy?.firstName,
    evidence.reviewedBy?.lastName,
  ]
    .filter(Boolean)
    .join(" ")
    .trim();

  const reviewerLabel =
    reviewerName ||
    (evidence.reviewedBy?.id
      ? `کاربر ${evidence.reviewedBy.id.toLocaleString("fa-IR")}`
      : "نامشخص");

  return (
    <article className="rounded-2xl border border-[#eae9e3] bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-[#78936e]" />

            <h3 className="font-bold text-gray-800">
              مدرک پرداخت #{evidence.id.toLocaleString("fa-IR")}
            </h3>
          </div>

          <p className="mt-2 text-xs text-gray-400">
            {evidence.source === "CUSTOMER"
              ? "ثبت‌شده توسط مشتری"
              : "ثبت‌شده توسط ادمین"}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getPaymentEvidenceStatusClasses(evidence.status)}`}
        >
          {getPaymentEvidenceStatusLabel(evidence.status)}
        </span>
      </div>

      <div className="mt-4 grid gap-3 border-t border-[#f0efe9] pt-4 sm:grid-cols-2">
        <BulkOrderEvidenceInfo
          icon={UserRound}
          label="ثبت‌کننده"
          value={submitterLabel}
        />

        <BulkOrderEvidenceInfo
          icon={Clock3}
          label="تاریخ ثبت"
          value={formatBulkOrderDate(evidence.createdAt)}
        />

        {evidence.trackingNumber && (
          <BulkOrderEvidenceInfo
            icon={Hash}
            label="شماره پیگیری"
            value={evidence.trackingNumber}
            direction="ltr"
          />
        )}
      </div>

      {evidence.description && (
        <div className="mt-4 rounded-xl bg-[#fafbf8] p-3">
          <p className="text-xs font-semibold text-gray-500">
            توضیحات ثبت‌کننده
          </p>

          <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-6 text-gray-700">
            {evidence.description}
          </p>
        </div>
      )}

      {receiptUrl && (
        <div className="mt-4 rounded-xl border border-[#eae9e3] p-3">
          <div className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-700">
            <FileImage size={17} className="text-[#78936e]" />
            تصویر رسید پرداخت
          </div>

          <a
            href={receiptUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex max-w-full flex-wrap items-center gap-3"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={receiptUrl}
              alt="تصویر رسید پرداخت"
              loading="lazy"
              className="size-24 rounded-lg border border-[#eae9e3] object-cover"
            />

            <span className="text-xs font-medium text-[#456b50]">
              مشاهده تصویر در اندازه کامل
            </span>
          </a>
        </div>
      )}

      {evidence.reviewedAt && (
        <div className="mt-4 space-y-3 rounded-xl bg-[#f7f8f5] p-3">
          <div className="flex items-center gap-2">
            <ShieldCheck size={15} className="text-[#78936e]" />

            <p className="text-xs font-medium text-gray-600">
              بررسی‌شده توسط: {reviewerLabel}
            </p>
          </div>

          <p className="text-xs text-gray-500">
            تاریخ بررسی: {formatBulkOrderDate(evidence.reviewedAt)}
          </p>

          {evidence.reviewNote && (
            <p className="whitespace-pre-wrap break-words text-sm leading-6 text-gray-700">
              {evidence.reviewNote}
            </p>
          )}
        </div>
      )}

      {canReview && (
        <div className="mt-5 flex flex-col gap-2 border-t border-[#f0efe9] pt-4 sm:flex-row">
          <button
            type="button"
            onClick={() => onReview(evidence.id, "VERIFIED")}
            disabled={reviewing}
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {reviewing ? (
              <LoaderCircle size={16} className="animate-spin" />
            ) : (
              <CheckCircle2 size={16} />
            )}
            تأیید مدرک
          </button>

          <button
            type="button"
            onClick={() => onReview(evidence.id, "REJECTED")}
            disabled={reviewing}
            className="inline-flex min-h-10 flex-1 items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <XCircle size={16} />
            رد مدرک
          </button>
        </div>
      )}
    </article>
  );
}
