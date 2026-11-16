"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Search,
  ShoppingBag,
  Clock3,
  CheckCircle2,
  XCircle,
  Truck,
  Eye,
  ChevronLeft,
  SlidersHorizontal,
  X,
} from "lucide-react";

import { mockOrders } from "../data/orders.mock";
import type {
  AdminOrder,
  OrderStatus,
  PaymentStatus,
} from "../types/order.types";

const orderStatusLabels: Record<OrderStatus, string> = {
  pending: "در انتظار تأیید",
  confirmed: "تأیید شده",
  processing: "در حال پردازش",
  shipped: "ارسال شده",
  delivered: "تحویل شده",
  cancelled: "لغو شده",
  returned: "مرجوع شده",
};

const paymentStatusLabels: Record<PaymentStatus, string> = {
  pending: "در انتظار پرداخت",
  paid: "پرداخت موفق",
  failed: "پرداخت ناموفق",
  refunded: "بازپرداخت شده",
};

const orderStatusStyles: Record<OrderStatus, string> = {
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-blue-50 text-blue-700",
  processing: "bg-indigo-50 text-indigo-700",
  shipped: "bg-violet-50 text-violet-700",
  delivered: "bg-emerald-50 text-emerald-700",
  cancelled: "bg-red-50 text-red-700",
  returned: "bg-orange-50 text-orange-700",
};

const paymentStatusStyles: Record<PaymentStatus, string> = {
  pending: "bg-amber-50 text-amber-700",
  paid: "bg-emerald-50 text-emerald-700",
  failed: "bg-red-50 text-red-700",
  refunded: "bg-slate-100 text-slate-600",
};

const formatPrice = (price: number) => `${price.toLocaleString("fa-IR")} تومان`;

function OrderStatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${orderStatusStyles[status]}`}
    >
      {orderStatusLabels[status]}
    </span>
  );
}

function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${paymentStatusStyles[status]}`}
    >
      {paymentStatusLabels[status]}
    </span>
  );
}

function StatCard({
  title,
  value,
  description,
  icon: Icon,
  iconClass,
}: {
  title: string;
  value: string | number;
  description: string;
  icon: typeof ShoppingBag;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="mt-2 text-2xl font-bold text-[#123f35]">
            {value.toLocaleString("fa-IR")}
          </p>
          <p className="mt-1 text-xs text-gray-400">{description}</p>
        </div>
        <div className={`rounded-xl p-3 ${iconClass}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

export default function OrdersTable() {
  const [orders] = useState<AdminOrder[]>(mockOrders);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [paymentFilter, setPaymentFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [showFilters, setShowFilters] = useState(false);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchValue = search.trim().toLowerCase();

      const matchesSearch =
        !searchValue ||
        order.orderNumber.toLowerCase().includes(searchValue) ||
        order.customer.name.toLowerCase().includes(searchValue) ||
        order.customer.phone.includes(searchValue);

      const matchesStatus =
        statusFilter === "all" || order.status === statusFilter;

      const matchesPayment =
        paymentFilter === "all" || order.paymentStatus === paymentFilter;

      const matchesDate =
        dateFilter === "all" ||
        (dateFilter === "recent" &&
          ["۱۴۰۵/۰۸/۰۱", "۱۴۰۵/۰۸/۰۲"].some((date) =>
            order.createdAt.includes(date),
          )) ||
        (dateFilter === "older" && order.createdAt.includes("۱۴۰۵/۰۷"));

      return matchesSearch && matchesStatus && matchesPayment && matchesDate;
    });
  }, [orders, search, statusFilter, paymentFilter, dateFilter]);

  const paidOrders = orders.filter(
    (order) => order.paymentStatus === "paid",
  ).length;

  const pendingOrders = orders.filter(
    (order) => order.status === "pending",
  ).length;

  const shippedOrders = orders.filter(
    (order) => order.status === "shipped",
  ).length;

  const clearFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setPaymentFilter("all");
    setDateFilter("all");
  };

  const hasActiveFilters =
    statusFilter !== "all" || paymentFilter !== "all" || dateFilter !== "all";

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            مدیریت سفارش‌ها
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            مشاهده، پیگیری و مدیریت سفارش‌های مشتریان
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl bg-[#edf4e9] px-4 py-2.5 text-sm text-[#123f35]">
          <ShoppingBag size={18} />
          <span>{orders.length.toLocaleString("fa-IR")} سفارش ثبت‌شده</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="کل سفارش‌ها"
          value={orders.length}
          description="تمام سفارش‌های ثبت‌شده"
          icon={ShoppingBag}
          iconClass="bg-[#edf4e9] text-[#123f35]"
        />
        <StatCard
          title="در انتظار تأیید"
          value={pendingOrders}
          description="نیازمند بررسی"
          icon={Clock3}
          iconClass="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="پرداخت موفق"
          value={paidOrders}
          description="سفارش‌های پرداخت‌شده"
          icon={CheckCircle2}
          iconClass="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          title="ارسال‌شده"
          value={shippedOrders}
          description="در مسیر تحویل به مشتری"
          icon={Truck}
          iconClass="bg-violet-50 text-violet-600"
        />
      </div>

      <div className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="جست‌وجو بر اساس شماره سفارش، نام یا موبایل..."
              className="h-11 w-full rounded-xl border border-[#eae9e3] bg-[#fffefb] pr-10 pl-4 text-sm outline-none transition focus:border-[#78936e]"
            />
          </div>

          <button
            type="button"
            onClick={() => setShowFilters((current) => !current)}
            className={`flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm transition ${
              showFilters || hasActiveFilters
                ? "border-[#123f35] bg-[#edf4e9] text-[#123f35]"
                : "border-[#eae9e3] text-gray-600 hover:bg-gray-50"
            }`}
          >
            <SlidersHorizontal size={17} />
            فیلترها
            {hasActiveFilters && (
              <span className="h-2 w-2 rounded-full bg-[#78936e]" />
            )}
          </button>
        </div>

        {showFilters && (
          <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#eae9e3] pt-4 sm:grid-cols-2 xl:grid-cols-4">
            <div>
              <label className="mb-1.5 block text-xs text-gray-500">
                وضعیت سفارش
              </label>
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="h-10 w-full rounded-xl border border-[#eae9e3] bg-white px-3 text-sm outline-none focus:border-[#78936e]"
              >
                <option value="all">همه وضعیت‌ها</option>
                {Object.entries(orderStatusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-gray-500">
                وضعیت پرداخت
              </label>
              <select
                value={paymentFilter}
                onChange={(event) => setPaymentFilter(event.target.value)}
                className="h-10 w-full rounded-xl border border-[#eae9e3] bg-white px-3 text-sm outline-none focus:border-[#78936e]"
              >
                <option value="all">همه پرداخت‌ها</option>
                {Object.entries(paymentStatusLabels).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs text-gray-500">
                زمان ثبت
              </label>
              <select
                value={dateFilter}
                onChange={(event) => setDateFilter(event.target.value)}
                className="h-10 w-full rounded-xl border border-[#eae9e3] bg-white px-3 text-sm outline-none focus:border-[#78936e]"
              >
                <option value="all">تمام تاریخ‌ها</option>
                <option value="recent">سفارش‌های اخیر</option>
                <option value="older">سفارش‌های قدیمی‌تر</option>
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={clearFilters}
                className="flex h-10 w-full items-center justify-center gap-2 rounded-xl text-sm text-gray-500 transition hover:bg-gray-50 hover:text-red-600"
              >
                <X size={16} />
                پاک کردن فیلترها
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
        <div className="flex items-center justify-between border-b border-[#eae9e3] px-4 py-4 sm:px-5">
          <div>
            <h2 className="font-semibold text-[#123f35]">فهرست سفارش‌ها</h2>
            <p className="mt-1 text-xs text-gray-400">
              {filteredOrders.length.toLocaleString("fa-IR")} سفارش پیدا شد
            </p>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="text-xs text-[#78936e] hover:text-[#123f35]"
            >
              حذف فیلترها
            </button>
          )}
        </div>

        {filteredOrders.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-16 text-center">
            <div className="rounded-2xl bg-gray-50 p-4 text-gray-400">
              <Search size={25} />
            </div>
            <p className="mt-4 font-medium text-gray-700">سفارشی پیدا نشد</p>
            <p className="mt-1 text-sm text-gray-400">
              عبارت جست‌وجو یا فیلترها را تغییر بده.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 text-sm font-medium text-[#78936e]"
            >
              پاک کردن جست‌وجو و فیلترها
            </button>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto lg:block">
              <table className="w-full min-w-[950px] text-right">
                <thead className="bg-[#fffefb] text-xs text-gray-500">
                  <tr>
                    <th className="px-5 py-4 font-medium">شماره سفارش</th>
                    <th className="px-5 py-4 font-medium">مشتری</th>
                    <th className="px-5 py-4 font-medium">تاریخ ثبت</th>
                    <th className="px-5 py-4 font-medium">مبلغ کل</th>
                    <th className="px-5 py-4 font-medium">پرداخت</th>
                    <th className="px-5 py-4 font-medium">وضعیت سفارش</th>
                    <th className="px-5 py-4 font-medium">جزئیات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#f0efe9]">
                  {filteredOrders.map((order) => (
                    <tr
                      key={order.id}
                      className="transition hover:bg-[#fffefb]"
                    >
                      <td className="px-5 py-4">
                        <span className="font-semibold text-[#123f35]">
                          {order.orderNumber}
                        </span>
                      </td>
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-gray-700">
                          {order.customer.name}
                        </p>
                        <p className="mt-1 text-xs text-gray-400" dir="ltr">
                          {order.customer.phone}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-sm text-gray-500">
                        {order.createdAt}
                      </td>
                      <td className="px-5 py-4 text-sm font-semibold text-gray-700">
                        {formatPrice(order.total)}
                      </td>
                      <td className="px-5 py-4">
                        <PaymentStatusBadge status={order.paymentStatus} />
                      </td>
                      <td className="px-5 py-4">
                        <OrderStatusBadge status={order.status} />
                      </td>
                      <td className="px-5 py-4">
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#123f35] transition hover:bg-[#edf4e9]"
                        >
                          <Eye size={15} />
                          مشاهده
                          <ChevronLeft size={14} />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="divide-y divide-[#f0efe9] lg:hidden">
              {filteredOrders.map((order) => (
                <div key={order.id} className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-semibold text-[#123f35]">
                        {order.orderNumber}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {order.createdAt}
                      </p>
                    </div>
                    <OrderStatusBadge status={order.status} />
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-medium text-gray-700">
                        {order.customer.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-400" dir="ltr">
                        {order.customer.phone}
                      </p>
                    </div>
                    <p className="text-sm font-bold text-[#123f35]">
                      {formatPrice(order.total)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#f0efe9] pt-3">
                    <PaymentStatusBadge status={order.paymentStatus} />
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#edf4e9] px-3 py-2 text-xs font-medium text-[#123f35]"
                    >
                      مشاهده جزئیات
                      <ChevronLeft size={14} />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
