"use client";

import Link from "next/link";
import {
  ArrowRight,
  ClipboardList,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

import {
  useAdminBulkOrderRequest,
  useReviewAdminBulkOrderPaymentEvidence,
} from "../hooks/bulk-order-requests.queries";

import BulkOrderDeliveryInfo from "@/features/bulk-order-requests/components/BulkOrderDeliveryInfo";

import BulkOrderPaymentEvidenceCard from "./BulkOrderPaymentEvidenceCard";
import BulkOrderPaymentEvidenceForm from "./BulkOrderPaymentEvidenceForm";
import BulkOrderRequestDecisionPanel from "./BulkOrderRequestDecisionPanel";
import BulkOrderRequestItemsCard from "./BulkOrderRequestItemsCard";
import BulkOrderRequestSummary from "./BulkOrderRequestSummary";
import BulkOrderRequestShipmentPanel from "./shipment/BulkOrderRequestShipmentPanel";
import { useAdminPermission } from "../../contexts/AdminPermissionsContext";

/**
 * Displays the complete administrative view of one bulk order request.
 *
 * @param props - Request identifier and public media base URL.
 * @returns Request details, delivery information, payment evidence,
 * and administrative decision controls.
 *
 * @remarks
 * Evidence is reviewed independently from the parent request.
 * Final confirmation is handled by the dedicated decision panel.
 */
export default function BulkOrderRequestDetails({
  requestId,
  mediaBaseUrl,
}: {
  requestId: number;
  mediaBaseUrl: string;
}) {
  const {
    data: request,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useAdminBulkOrderRequest(requestId);

  const reviewEvidence = useReviewAdminBulkOrderPaymentEvidence();
  const canUpdateRequest = useAdminPermission("bulk-order-requests.update");
  const canUpdatePayments = useAdminPermission("payments.update");

  /**
   * Sends an independent review decision for one payment evidence.
   *
   * @param evidenceId - Payment evidence identifier.
   * @param status - Verification or rejection decision.
   * @returns Nothing.
   */
  function handleEvidenceReview(
    evidenceId: number,
    status: "VERIFIED" | "REJECTED",
  ): void {
    if (!canUpdatePayments) {
      return;
    }

    reviewEvidence.mutate({
      requestId,
      evidenceId,
      payload: { status },
    });
  }

  if (isLoading) {
    return (
      <div
        dir="rtl"
        className="flex min-h-80 items-center justify-center gap-3 text-sm text-gray-500"
      >
        <LoaderCircle size={20} className="animate-spin" />
        در حال دریافت اطلاعات درخواست...
      </div>
    );
  }

  if (isError || !request) {
    return (
      <div
        dir="rtl"
        className="rounded-2xl border border-red-100 bg-white p-8 text-center"
      >
        <p className="text-sm text-red-600">
          {error instanceof Error
            ? error.message
            : "دریافت اطلاعات درخواست با خطا مواجه شد."}
        </p>

        <button
          type="button"
          onClick={() => refetch()}
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-4 py-2.5 text-sm font-medium text-white"
        >
          <RefreshCw size={15} />
          تلاش مجدد
        </button>
      </div>
    );
  }

  const canSubmitEvidence =
    request.status === "AWAITING_PAYMENT" ||
    request.status === "PAYMENT_UNDER_REVIEW";

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Link
            href="/admin/bulk-order-requests"
            className="inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#123f35]"
          >
            <ArrowRight size={16} />
            بازگشت به درخواست‌های خرید عمده
          </Link>

          <h1 className="mt-3 text-xl font-bold text-[#123f35] sm:text-2xl">
            جزئیات درخواست خرید عمده
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            بررسی اقلام، مدارک پرداخت و تصمیم نهایی
          </p>
        </div>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="inline-flex items-center gap-2 rounded-xl border border-[#eae9e3] bg-white px-4 py-2.5 text-sm font-medium text-[#123f35] transition hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw size={15} className={isFetching ? "animate-spin" : ""} />
          به‌روزرسانی
        </button>
      </div>

      {reviewEvidence.error && (
        <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700">
          {reviewEvidence.error.message}
        </div>
      )}

      <BulkOrderRequestSummary request={request} />

      <BulkOrderDeliveryInfo
        address={request.address}
        shippingMethod={request.shippingMethod}
      />

      <BulkOrderRequestItemsCard items={request.items} />

      {canUpdateRequest && <BulkOrderRequestShipmentPanel request={request} />}

      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ClipboardList size={19} className="text-[#78936e]" />
            <h2 className="font-bold text-gray-800">مدارک پرداخت</h2>
          </div>

          <span className="rounded-full bg-[#edf4e9] px-3 py-1 text-xs text-[#456b50]">
            {request.paymentEvidences.length.toLocaleString("fa-IR")} مدرک
          </span>
        </div>

        {request.paymentEvidences.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#dce5d7] bg-white px-5 py-10 text-center">
            <ClipboardList size={30} className="mx-auto text-gray-300" />

            <p className="mt-3 text-sm font-medium text-gray-600">
              هنوز مدرکی برای پرداخت ثبت نشده است.
            </p>
          </div>
        ) : (
          <div className="grid gap-4 xl:grid-cols-2">
            {request.paymentEvidences.map((evidence) => (
              <BulkOrderPaymentEvidenceCard
                key={evidence.id}
                evidence={evidence}
                mediaBaseUrl={mediaBaseUrl}
                reviewing={reviewEvidence.isPending}
                onReview={handleEvidenceReview}
                canReviewEvidence={canUpdatePayments}
              />
            ))}
          </div>
        )}
      </section>

      {canUpdatePayments && canSubmitEvidence && (
        <BulkOrderPaymentEvidenceForm
          requestId={request.id}
          mediaBaseUrl={mediaBaseUrl}
        />
      )}

      {canUpdateRequest && <BulkOrderRequestDecisionPanel request={request} />}
    </div>
  );
}
