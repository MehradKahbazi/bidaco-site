import { CalendarDays, Hash, Mail, Phone, UserRound } from "lucide-react";

import type { AdminBulkOrderRequest } from "../types/bulk-order-request.types";
import {
  formatBulkOrderDate,
  getBulkOrderCustomerName,
  getBulkOrderStatusClasses,
  getBulkOrderStatusLabel,
} from "../utils/bulk-order-request.utils";
import BulkOrderRequestInfoItem from "./BulkOrderRequestInfoItem";

/**
 * Displays customer details and the current request status.
 *
 * @param request - Bulk order request with customer information.
 * @returns Request summary card.
 */
export default function BulkOrderRequestSummary({
  request,
}: {
  request: AdminBulkOrderRequest;
}) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs text-gray-400">شماره درخواست</p>
          <div className="mt-2 flex items-center gap-2">
            <Hash size={17} className="text-[#78936e]" />
            <h2 className="text-lg font-bold text-[#123f35]" dir="ltr">
              {request.requestNumber}
            </h2>
          </div>
        </div>

        <span
          className={`rounded-full px-3 py-1.5 text-xs font-semibold ${getBulkOrderStatusClasses(request.status)}`}
        >
          {getBulkOrderStatusLabel(request.status)}
        </span>
      </div>

      <div className="mt-5 grid gap-4 border-t border-[#f0efe9] pt-5 sm:grid-cols-2">
        <BulkOrderRequestInfoItem
          icon={UserRound}
          label="نام مشتری"
          value={getBulkOrderCustomerName(request)}
        />

        <BulkOrderRequestInfoItem
          icon={Phone}
          label="شماره موبایل"
          value={request.customer.mobile ?? "ثبت نشده"}
          direction="ltr"
        />

        <BulkOrderRequestInfoItem
          icon={Mail}
          label="ایمیل"
          value={request.customer.email ?? "ثبت نشده"}
          direction="ltr"
        />

        <BulkOrderRequestInfoItem
          icon={CalendarDays}
          label="تاریخ ثبت"
          value={formatBulkOrderDate(request.createdAt)}
        />
      </div>

      {request.customerNote && (
        <div className="mt-5 rounded-xl border border-amber-100 bg-amber-50 p-4">
          <p className="text-xs font-semibold text-amber-800">توضیحات مشتری</p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-amber-900">
            {request.customerNote}
          </p>
        </div>
      )}

      {request.adminNote && (
        <div className="mt-3 rounded-xl border border-[#eae9e3] bg-[#fafbf8] p-4">
          <p className="text-xs font-semibold text-gray-600">یادداشت ادمین</p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-gray-700">
            {request.adminNote}
          </p>
        </div>
      )}

      {request.rejectionReason && (
        <div className="mt-3 rounded-xl border border-red-100 bg-red-50 p-4">
          <p className="text-xs font-semibold text-red-700">دلیل رد درخواست</p>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-7 text-red-800">
            {request.rejectionReason}
          </p>
        </div>
      )}
    </section>
  );
}
