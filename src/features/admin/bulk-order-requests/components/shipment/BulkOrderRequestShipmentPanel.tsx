"use client";

import { useState } from "react";
import { CheckCircle2, LoaderCircle, PackageCheck, Truck } from "lucide-react";

import {
  useDeliverAdminBulkOrderRequest,
  useShipAdminBulkOrderRequest,
} from "../../hooks/bulk-order-requests.queries";

import { formatBulkOrderDate } from "../../utils/bulk-order-request.utils";

import type { BulkOrderRequestShipmentPanelProps } from "./bulk-order-request-shipment.types";

/**
 * Manages shipment registration and delivery confirmation.
 *
 * @param request - Bulk order request with its shipment information.
 * @returns Shipment controls or the current shipment summary.
 *
 * @remarks
 * Shipment can only be registered for CONFIRMED requests.
 * Delivery can only be confirmed for SHIPPED requests.
 * Inventory changes are handled transactionally by the backend.
 */
export default function BulkOrderRequestShipmentPanel({
  request,
}: BulkOrderRequestShipmentPanelProps) {
  const [trackingNumber, setTrackingNumber] = useState("");

  const shipRequest = useShipAdminBulkOrderRequest();
  const deliverRequest = useDeliverAdminBulkOrderRequest();

  const isPending = shipRequest.isPending || deliverRequest.isPending;

  const shippedByName = request.shippedBy
    ? [request.shippedBy.firstName, request.shippedBy.lastName]
        .filter(Boolean)
        .join(" ")
        .trim()
    : null;

  const deliveredByName = request.deliveredBy
    ? [request.deliveredBy.firstName, request.deliveredBy.lastName]
        .filter(Boolean)
        .join(" ")
        .trim()
    : null;

  /**
   * Registers shipment and optionally submits its tracking number.
   */
  function handleShip(): void {
    shipRequest.mutate({
      requestId: request.id,
      payload: {
        trackingNumber: trackingNumber.trim() || undefined,
      },
    });
  }

  /**
   * Confirms that the shipped request has been delivered.
   */
  function handleDeliver(): void {
    deliverRequest.mutate(request.id);
  }

  if (request.status === "CONFIRMED") {
    return (
      <section className="rounded-2xl border border-[#dce8df] bg-white p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Truck size={20} className="text-[#456b50]" />
          <h2 className="font-bold text-gray-800">ثبت ارسال سفارش عمده</h2>
        </div>

        <p className="mt-3 text-sm leading-6 text-gray-500">
          با ثبت ارسال، موجودی رزروشده از انبار کسر می‌شود و وضعیت درخواست به
          «ارسال شده» تغییر می‌کند.
        </p>

        <div className="mt-5">
          <label
            htmlFor="bulk-order-shipment-tracking-number"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            شماره پیگیری مرسوله
            <span className="mr-1 text-xs font-normal text-gray-400">
              (اختیاری)
            </span>
          </label>

          <input
            id="bulk-order-shipment-tracking-number"
            type="text"
            value={trackingNumber}
            onChange={(event) => setTrackingNumber(event.target.value)}
            maxLength={150}
            placeholder="شماره پیگیری شرکت حمل‌ونقل"
            disabled={isPending}
            className="min-h-11 w-full rounded-xl border border-[#eae9e3] px-3 py-2.5 text-sm outline-none transition focus:border-[#78936e] disabled:bg-gray-50"
          />
        </div>

        <button
          type="button"
          onClick={handleShip}
          disabled={isPending}
          className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {shipRequest.isPending ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <Truck size={17} />
          )}
          ثبت ارسال و کسر موجودی
        </button>

        {shipRequest.error && (
          <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm leading-6 text-red-600">
            {shipRequest.error.message}
          </p>
        )}
      </section>
    );
  }

  if (request.status === "SHIPPED") {
    return (
      <section className="rounded-2xl border border-sky-100 bg-white p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Truck size={20} className="text-sky-700" />
          <h2 className="font-bold text-gray-800">اطلاعات ارسال</h2>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-sky-50 p-4">
            <p className="text-xs text-gray-500">زمان ارسال</p>
            <p className="mt-2 text-sm font-semibold text-gray-800">
              {request.shippedAt
                ? formatBulkOrderDate(request.shippedAt)
                : "ثبت نشده"}
            </p>
          </div>

          <div className="rounded-xl bg-sky-50 p-4">
            <p className="text-xs text-gray-500">شماره پیگیری</p>
            <p className="mt-2 break-all text-sm font-semibold text-gray-800">
              {request.trackingNumber || "ثبت نشده"}
            </p>
          </div>
        </div>

        {shippedByName && (
          <p className="mt-3 text-xs text-gray-500">
            ثبت‌کننده ارسال: {shippedByName}
          </p>
        )}

        <button
          type="button"
          onClick={handleDeliver}
          disabled={isPending}
          className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {deliverRequest.isPending ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <PackageCheck size={17} />
          )}
          تأیید تحویل سفارش
        </button>

        {deliverRequest.error && (
          <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm leading-6 text-red-600">
            {deliverRequest.error.message}
          </p>
        )}
      </section>
    );
  }

  if (request.status === "DELIVERED") {
    return (
      <section className="rounded-2xl border border-emerald-100 bg-white p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <CheckCircle2 size={20} className="text-emerald-600" />
          <h2 className="font-bold text-gray-800">تحویل سفارش تکمیل شده است</h2>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-emerald-50 p-4">
            <p className="text-xs text-gray-500">زمان ارسال</p>
            <p className="mt-2 text-sm font-semibold text-gray-800">
              {request.shippedAt
                ? formatBulkOrderDate(request.shippedAt)
                : "ثبت نشده"}
            </p>
          </div>

          <div className="rounded-xl bg-emerald-50 p-4">
            <p className="text-xs text-gray-500">زمان تحویل</p>
            <p className="mt-2 text-sm font-semibold text-gray-800">
              {request.deliveredAt
                ? formatBulkOrderDate(request.deliveredAt)
                : "ثبت نشده"}
            </p>
          </div>

          <div className="rounded-xl bg-gray-50 p-4 sm:col-span-2">
            <p className="text-xs text-gray-500">شماره پیگیری</p>
            <p className="mt-2 break-all text-sm font-semibold text-gray-800">
              {request.trackingNumber || "ثبت نشده"}
            </p>
          </div>
        </div>

        {shippedByName && (
          <p className="mt-3 text-xs text-gray-500">
            ثبت‌کننده ارسال: {shippedByName}
          </p>
        )}

        {deliveredByName && (
          <p className="mt-2 text-xs text-gray-500">
            تأییدکننده تحویل: {deliveredByName}
          </p>
        )}
      </section>
    );
  }

  return null;
}
