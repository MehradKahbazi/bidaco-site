"use client";

import { useMemo, useState } from "react";
import { ClipboardList, RefreshCw, Search } from "lucide-react";

import { useAdminBulkOrderRequestList } from "../hooks/bulk-order-requests.queries";
import BulkOrderRequestRow from "./BulkOrderRequestRow";
import BulkOrderRequestStatCard from "./BulkOrderRequestStatCard";

import type { BulkOrderRequestStatus } from "../types/bulk-order-request.types";

const statusLabels: Record<BulkOrderRequestStatus, string> = {
  AWAITING_PAYMENT: "در انتظار پرداخت",
  PAYMENT_UNDER_REVIEW: "در انتظار بررسی پرداخت",
  CONFIRMED: "تأیید شده",
  REJECTED: "رد شده",
  CANCELLED: "لغو شده",
  SHIPPED: "ارسال شده",
  DELIVERED: "تحویل شده",
};

/**
 * Displays the administrative bulk order request list.
 *
 * @remarks
 * Uses the real backend API through React Query.
 * Search and status filtering are applied to the loaded records.
 */
export default function BulkOrderRequestsTable() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    BulkOrderRequestStatus | "ALL"
  >("ALL");

  const {
    data: requests = [],
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useAdminBulkOrderRequestList();

  const filteredRequests = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();

    return requests.filter((request) => {
      const customerName = [
        request.customer.firstName,
        request.customer.lastName,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !normalizedSearch ||
        request.requestNumber.toLowerCase().includes(normalizedSearch) ||
        customerName.includes(normalizedSearch) ||
        (request.customer.mobile ?? "").includes(normalizedSearch);

      const matchesStatus =
        statusFilter === "ALL" || request.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [requests, search, statusFilter]);

  const awaitingPaymentCount = requests.filter(
    (request) => request.status === "AWAITING_PAYMENT",
  ).length;

  const underReviewCount = requests.filter(
    (request) => request.status === "PAYMENT_UNDER_REVIEW",
  ).length;

  const confirmedCount = requests.filter(
    (request) => request.status === "CONFIRMED",
  ).length;

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            درخواست‌های خرید عمده
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            مشاهده درخواست‌ها و بررسی مدارک پرداخت مشتریان
          </p>
        </div>

        <button
          type="button"
          onClick={() => refetch()}
          disabled={isFetching}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#eae9e3] bg-white px-4 py-2.5 text-sm font-medium text-[#123f35] transition hover:bg-gray-50 disabled:opacity-50"
        >
          <RefreshCw size={16} className={isFetching ? "animate-spin" : ""} />
          به‌روزرسانی
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <BulkOrderRequestStatCard
          title="کل درخواست‌ها"
          value={requests.length}
          description="تمام درخواست‌های ثبت‌شده"
        />
        <BulkOrderRequestStatCard
          title="در انتظار پرداخت"
          value={awaitingPaymentCount}
          description="منتظر ثبت مدرک پرداخت"
        />
        <BulkOrderRequestStatCard
          title="در انتظار بررسی"
          value={underReviewCount}
          description="دارای مدرک پرداخت ثبت‌شده"
        />
        <BulkOrderRequestStatCard
          title="تأیید نهایی‌شده"
          value={confirmedCount}
          description="درخواست‌های تأییدشده"
        />
      </div>

      <div className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="جستجو بر اساس شماره درخواست، نام یا موبایل مشتری..."
              className="h-11 w-full rounded-xl border border-[#eae9e3] bg-white pr-10 pl-4 text-sm outline-none transition focus:border-[#78936e]"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(
                event.target.value as BulkOrderRequestStatus | "ALL",
              )
            }
            className="h-11 rounded-xl border border-[#eae9e3] bg-white px-3 text-sm text-gray-700 outline-none focus:border-[#78936e]"
          >
            <option value="ALL">تمام وضعیت‌ها</option>
            {Object.entries(statusLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>

        {isLoading ? (
          <div className="py-16 text-center text-sm text-gray-500">
            در حال دریافت درخواست‌ها...
          </div>
        ) : isError ? (
          <div className="py-16 text-center">
            <p className="text-sm text-red-600">
              {error instanceof Error
                ? error.message
                : "دریافت درخواست‌ها با خطا مواجه شد."}
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="mt-4 rounded-lg bg-[#123f35] px-4 py-2 text-sm font-medium text-white"
            >
              تلاش مجدد
            </button>
          </div>
        ) : filteredRequests.length === 0 ? (
          <div className="flex flex-col items-center py-16 text-center">
            <ClipboardList size={36} className="text-gray-300" />
            <p className="mt-3 text-sm font-medium text-gray-600">
              درخواستی پیدا نشد
            </p>
            <p className="mt-1 text-xs text-gray-400">
              فیلترها یا عبارت جستجو را تغییر دهید.
            </p>
          </div>
        ) : (
          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[850px] text-right">
              <thead>
                <tr className="border-b border-[#eae9e3] text-xs text-gray-500">
                  <th className="px-3 py-3 font-medium">شماره درخواست</th>
                  <th className="px-3 py-3 font-medium">مشتری</th>
                  <th className="px-3 py-3 font-medium">تعداد اقلام</th>
                  <th className="px-3 py-3 font-medium">مبلغ کل</th>
                  <th className="px-3 py-3 font-medium">وضعیت</th>
                  <th className="px-3 py-3 font-medium">تاریخ ثبت</th>
                  <th className="px-3 py-3 font-medium">عملیات</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#f0efe9]">
                {filteredRequests.map((request) => (
                  <BulkOrderRequestRow key={request.id} request={request} />
                ))}
              </tbody>
            </table>
          </div>
        )}

        {!isLoading && !isError && filteredRequests.length > 0 && (
          <div className="mt-4 border-t border-[#f0efe9] pt-4 text-xs text-gray-500">
            نمایش {filteredRequests.length.toLocaleString("fa-IR")} درخواست از{" "}
            {requests.length.toLocaleString("fa-IR")} درخواست
          </div>
        )}
      </div>
    </div>
  );
}
