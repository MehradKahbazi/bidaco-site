"use client";

import { useState } from "react";
import { CheckCircle2, LoaderCircle, ShieldCheck, XCircle } from "lucide-react";

import {
  useConfirmAdminBulkOrderRequest,
  useRejectAdminBulkOrderRequest,
} from "../hooks/bulk-order-requests.queries";

import type { AdminBulkOrderRequest } from "../types/bulk-order-request.types";

type BulkOrderRequestDecisionPanelProps = {
  request: AdminBulkOrderRequest;
};

/**
 * Provides final confirmation or rejection controls for a bulk request.
 *
 * @param request - Request and its payment evidence records.
 * @returns Final request decision panel.
 *
 * @remarks
 * Confirmation is available only when at least one payment evidence
 * has been verified. Evidence review alone never confirms the request.
 */
export default function BulkOrderRequestDecisionPanel({
  request,
}: BulkOrderRequestDecisionPanelProps) {
  const [rejectionReason, setRejectionReason] = useState("");
  const [validationError, setValidationError] = useState("");

  const confirmRequest = useConfirmAdminBulkOrderRequest();
  const rejectRequest = useRejectAdminBulkOrderRequest();

  const canMakeDecision =
    request.status === "AWAITING_PAYMENT" ||
    request.status === "PAYMENT_UNDER_REVIEW";

  const hasVerifiedEvidence = request.paymentEvidences.some(
    (evidence) => evidence.status === "VERIFIED",
  );

  const isPending = confirmRequest.isPending || rejectRequest.isPending;

  /**
   * Confirms the request after a verified payment evidence exists.
   *
   * @returns Nothing.
   */
  function handleConfirm(): void {
    confirmRequest.mutate(request.id);
  }

  /**
   * Rejects the request with the administrator's required reason.
   *
   * @returns Nothing.
   */
  function handleReject(): void {
    const normalizedReason = rejectionReason.trim();

    if (!normalizedReason) {
      setValidationError("وارد کردن دلیل رد درخواست الزامی است.");
      return;
    }

    setValidationError("");

    rejectRequest.mutate(
      {
        requestId: request.id,
        payload: {
          reason: normalizedReason,
        },
      },
      {
        onSuccess: () => setRejectionReason(""),
      },
    );
  }

  if (!canMakeDecision) {
    return (
      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <ShieldCheck size={19} className="text-[#78936e]" />
          <h2 className="font-bold text-gray-800">تصمیم نهایی</h2>
        </div>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          این درخواست در وضعیت نهایی قرار دارد و امکان تغییر تصمیم آن از این بخش
          وجود ندارد.
        </p>
      </section>
    );
  }

  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <ShieldCheck size={19} className="text-[#78936e]" />
        <h2 className="font-bold text-gray-800">تصمیم نهایی درخواست</h2>
      </div>

      <div className="mt-4 rounded-xl bg-[#fafbf8] p-4">
        <p className="text-sm font-semibold text-gray-700">
          وضعیت مدارک پرداخت
        </p>

        <div className="mt-3 flex flex-wrap gap-3 text-xs">
          <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-700">
            تأییدشده:{" "}
            {
              request.paymentEvidences.filter(
                (evidence) => evidence.status === "VERIFIED",
              ).length
            }
          </span>

          <span className="rounded-full bg-amber-50 px-3 py-1.5 text-amber-700">
            در انتظار بررسی:{" "}
            {
              request.paymentEvidences.filter(
                (evidence) => evidence.status === "PENDING",
              ).length
            }
          </span>

          <span className="rounded-full bg-red-50 px-3 py-1.5 text-red-700">
            ردشده:{" "}
            {
              request.paymentEvidences.filter(
                (evidence) => evidence.status === "REJECTED",
              ).length
            }
          </span>
        </div>
      </div>

      {!hasVerifiedEvidence && (
        <p className="mt-4 rounded-xl border border-amber-100 bg-amber-50 p-3 text-xs leading-6 text-amber-800">
          برای تأیید نهایی درخواست، ابتدا باید حداقل یک مدرک پرداخت را تأیید
          کنید.
        </p>
      )}

      <button
        type="button"
        onClick={handleConfirm}
        disabled={!hasVerifiedEvidence || isPending}
        className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-40"
      >
        {confirmRequest.isPending ? (
          <LoaderCircle size={17} className="animate-spin" />
        ) : (
          <CheckCircle2 size={17} />
        )}
        تأیید نهایی درخواست
      </button>

      <div className="mt-5 border-t border-[#f0efe9] pt-5">
        <label
          htmlFor="bulk-order-rejection-reason"
          className="mb-2 block text-sm font-semibold text-gray-700"
        >
          دلیل رد درخواست
        </label>

        <textarea
          id="bulk-order-rejection-reason"
          value={rejectionReason}
          onChange={(event) => setRejectionReason(event.target.value)}
          maxLength={2000}
          rows={3}
          placeholder="دلیل رد درخواست را برای مشتری بنویسید..."
          className="w-full resize-y rounded-xl border border-[#eae9e3] px-3 py-2.5 text-sm leading-6 outline-none transition focus:border-red-300"
        />

        <button
          type="button"
          onClick={handleReject}
          disabled={isPending}
          className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {rejectRequest.isPending ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <XCircle size={17} />
          )}
          رد درخواست
        </button>
      </div>

      {(validationError || confirmRequest.error || rejectRequest.error) && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm leading-6 text-red-600">
          {validationError ||
            confirmRequest.error?.message ||
            rejectRequest.error?.message}
        </p>
      )}
    </section>
  );
}
