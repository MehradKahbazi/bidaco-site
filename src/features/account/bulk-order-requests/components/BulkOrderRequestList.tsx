"use client";

import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ClipboardList,
  LoaderCircle,
} from "lucide-react";

import { useMyBulkOrderRequestList } from "../hooks/bulk-order-requests.queries";
import BulkOrderRequestStatusBadge from "./BulkOrderRequestStatusBadge";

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
 * Formats an ISO timestamp using the Persian calendar and locale.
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
 * Renders the authenticated customer's bulk request list.
 *
 * @returns Customer bulk order request history.
 */
export default function BulkOrderRequestList() {
  const query = useMyBulkOrderRequestList();

  if (query.isPending) {
    return (
      <div className="flex min-h-56 items-center justify-center gap-2 text-sm text-gray-500">
        <LoaderCircle className="animate-spin" size={20} />
        در حال دریافت درخواست‌ها...
      </div>
    );
  }

  if (query.isError) {
    return (
      <div className="rounded-2xl border border-red-100 bg-white p-6 text-center">
        <AlertCircle className="mx-auto text-red-500" />
        <p className="mt-3 text-sm text-red-700">{query.error.message}</p>
        <button
          onClick={() => void query.refetch()}
          className="mt-4 rounded-lg bg-[#123f35] px-4 py-2 text-sm text-white"
        >
          تلاش دوباره
        </button>
      </div>
    );
  }

  const requests = query.data ?? [];

  if (requests.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-[#d8d8cf] bg-white px-5 py-12 text-center">
        <ClipboardList size={34} className="mx-auto text-[#78936e]" />

        <h2 className="mt-4 font-bold text-[#123f35]">
          هنوز درخواست عمده‌ای ثبت نکرده‌اید
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          درخواست‌های خرید عمده‌ای که ثبت کنید در این قسمت نمایش داده می‌شوند.
        </p>

        <Link
          href="/products"
          className="mt-5 inline-flex rounded-xl bg-[#123f35] px-4 py-2.5 text-sm font-semibold text-white"
        >
          مشاهده محصولات
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-gray-500">
        {new Intl.NumberFormat("fa-IR").format(requests.length)} درخواست ثبت‌شده
      </p>

      {requests.map((request) => (
        <article
          key={request.id}
          className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-xs text-gray-400">شماره درخواست</p>
              <h2 className="mt-1 font-bold text-[#123f35]" dir="ltr">
                {request.requestNumber}
              </h2>
            </div>

            <BulkOrderRequestStatusBadge status={request.status} />
          </div>

          <div className="mt-4 grid gap-3 border-t border-[#f0efe9] pt-4 sm:grid-cols-3">
            <div>
              <p className="text-xs text-gray-400">تاریخ ثبت</p>
              <p className="mt-1 text-sm text-gray-700">
                {formatDate(request.createdAt)}
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">تعداد اقلام</p>
              <p className="mt-1 text-sm text-gray-700">
                {new Intl.NumberFormat("fa-IR").format(request.items.length)}{" "}
                قلم
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">مبلغ کل</p>
              <p className="mt-1 text-sm font-bold text-[#123f35]">
                {formatPrice(request.subtotal)}
              </p>
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <Link
              href={`/account/bulk-order-requests/${request.id}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#edf4e9] px-4 py-2.5 text-sm font-semibold text-[#123f35] hover:bg-[#dce8d6]"
            >
              مشاهده جزئیات
              <ArrowLeft size={16} />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
