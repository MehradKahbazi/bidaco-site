"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  CreditCard,
  MapPin,
  Package,
  Truck,
} from "lucide-react";

import OrderStatusBadge from "./OrderStatusBadge";

import type { CustomerOrder, CustomerOrderStatus } from "../types/order.types";

/**
 * Props accepted by the customer order details component.
 */
interface OrderDetailsProps {
  /** Order retrieved from the customer-facing API. */
  order: CustomerOrder;

  /** Indicates whether a payment retry request is in progress. */
  isRetryingPayment: boolean;

  /** Starts another payment attempt for this order. */
  onRetryPayment: () => void;
}

/**
 * Returns a localized representation of a date.
 *
 * @param value - ISO date string returned by the backend.
 * @returns Persian date and time, or a fallback for invalid values.
 */
function formatOrderDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "نامشخص";
  }

  return new Intl.DateTimeFormat("fa-IR", {
    dateStyle: "long",
    timeStyle: "short",
  }).format(date);
}

/**
 * Formats a decimal monetary value without floating-point conversion.
 *
 * @param value - Integer monetary amount returned by the backend.
 * @returns Formatted amount in toman.
 */
function formatOrderMoney(value: string): string {
  try {
    return `${new Intl.NumberFormat("fa-IR").format(BigInt(value))} تومان`;
  } catch {
    return "نامشخص";
  }
}

/**
 * Determines the completed fulfillment timeline steps for an order.
 *
 * @param status - Current order fulfillment status.
 * @returns Number of completed steps in the order timeline.
 */
function getCompletedTimelineSteps(status: CustomerOrderStatus): number {
  const completedSteps: Record<CustomerOrderStatus, number> = {
    PENDING: 0,
    CONFIRMED: 1,
    PROCESSING: 2,
    PACKED: 3,
    SHIPPED: 4,
    DELIVERED: 5,
    CANCELED: 0,
  };

  return completedSteps[status];
}

/**
 * Displays live order details, delivery information, and payment actions.
 *
 * @param props - Order data and payment retry state.
 * @returns Customer order details interface.
 */
export default function OrderDetails({
  order,
  isRetryingPayment,
  onRetryPayment,
}: OrderDetailsProps) {
  const timeline = [
    { label: "ثبت سفارش", icon: CheckCircle2 },
    { label: "تأیید سفارش", icon: CheckCircle2 },
    { label: "آماده‌سازی", icon: Package },
    { label: "بسته‌بندی", icon: Package },
    { label: "تحویل به پست", icon: Truck },
    { label: "تحویل سفارش", icon: CheckCircle2 },
  ];

  const completedSteps = getCompletedTimelineSteps(order.status);
  const isCanceled = order.status === "CANCELED";
  const canRetryPayment = order.status === "PENDING";

  return (
    <div className="space-y-5">
      <Link
        href="/account/orders"
        className="inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#123f35]"
      >
        <ArrowRight size={17} />
        بازگشت به سفارش‌ها
      </Link>

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-[#123f35]">
              سفارش {order.orderNumber}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              تاریخ ثبت: {formatOrderDate(order.createdAt)}
            </p>
          </div>

          <OrderStatusBadge status={order.status} />
        </div>

        {isCanceled ? (
          <p className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">
            این سفارش لغو شده است.
          </p>
        ) : (
          <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {timeline.map(({ label, icon: Icon }, index) => {
              const completed = completedSteps >= index + 1;

              return (
                <div key={label} className="relative text-center">
                  <div
                    className={`mx-auto flex size-11 items-center justify-center rounded-full ${
                      completed
                        ? "bg-[#edf4e9] text-[#123f35]"
                        : "bg-gray-100 text-gray-400"
                    }`}
                  >
                    <Icon size={21} />
                  </div>

                  <p
                    className={`mt-2 text-xs ${
                      completed
                        ? "font-semibold text-[#123f35]"
                        : "text-gray-400"
                    }`}
                  >
                    {label}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {order.status === "PENDING" && (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex items-start gap-3">
              <Clock3 size={20} className="mt-0.5 shrink-0 text-amber-700" />

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-amber-800">
                  سفارش هنوز در انتظار تأیید است
                </p>

                <p className="mt-1 text-xs leading-6 text-amber-700">
                  اگر پرداخت قبلی کامل نشده باشد، می‌توانی دوباره فرایند پرداخت
                  آزمایشی را اجرا کنی. وضعیت نهایی توسط سرور بررسی می‌شود.
                </p>

                <button
                  type="button"
                  onClick={onRetryPayment}
                  disabled={isRetryingPayment}
                  className="mt-3 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-[#123f35] px-4 text-xs font-semibold text-white transition hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <CreditCard size={16} />
                  {isRetryingPayment
                    ? "در حال پردازش..."
                    : "تلاش مجدد پرداخت آزمایشی"}
                </button>
              </div>
            </div>
          </div>
        )}

        {order.status === "SHIPPED" && order.shippedAt && (
          <p className="mt-5 rounded-xl bg-[#f7f7f2] p-3 text-sm text-gray-700">
            تاریخ ارسال: {formatOrderDate(order.shippedAt)}
          </p>
        )}

        {order.status === "DELIVERED" && order.deliveredAt && (
          <p className="mt-5 rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700">
            تاریخ تحویل: {formatOrderDate(order.deliveredAt)}
          </p>
        )}
      </section>

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-2">
          <Package size={21} className="text-[#123f35]" />
          <h3 className="font-bold text-gray-800">محصولات سفارش</h3>
        </div>

        {order.items.length > 0 ? (
          <div className="divide-y divide-[#eae9e3]">
            {order.items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 py-4 first:pt-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#f3f5ed] text-[#123f35]">
                    <Package size={22} />
                  </div>

                  <div>
                    <p className="font-semibold text-gray-800">
                      {item.productName}
                    </p>

                    {item.variantTitle && (
                      <p className="mt-1 text-sm text-gray-500">
                        {item.variantTitle}
                      </p>
                    )}

                    <p className="mt-1 text-xs text-gray-500">
                      کد محصول:{" "}
                      <span dir="ltr" className="inline-block">
                        {item.sku}
                      </span>
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      تعداد:{" "}
                      {new Intl.NumberFormat("fa-IR").format(item.quantity)}
                    </p>
                  </div>
                </div>

                <div className="sm:text-left">
                  <p className="text-sm font-semibold text-[#123f35]">
                    {formatOrderMoney(item.totalPrice)}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    هر واحد: {formatOrderMoney(item.unitPrice)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-6 text-center text-sm text-gray-500">
            محصولی برای این سفارش ثبت نشده است.
          </p>
        )}
      </section>

      <section className="grid gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <MapPin size={21} className="text-[#123f35]" />
            <h3 className="font-bold text-gray-800">آدرس گیرنده</h3>
          </div>

          {order.shippingAddress ? (
            <>
              <p className="font-medium text-gray-800">
                {order.shippingAddress.receiverName}
              </p>

              <p dir="ltr" className="mt-2 text-right text-sm text-gray-600">
                {order.shippingAddress.mobile}
              </p>

              <p className="mt-3 text-sm leading-7 text-gray-600">
                {order.shippingAddress.province}، {order.shippingAddress.city}،{" "}
                {order.shippingAddress.address}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                کد پستی: {order.shippingAddress.postalCode}
              </p>
            </>
          ) : (
            <p className="text-sm text-gray-500">
              اطلاعات آدرس برای این سفارش ثبت نشده است.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2">
            <CreditCard size={21} className="text-[#123f35]" />
            <h3 className="font-bold text-gray-800">خلاصه مالی سفارش</h3>
          </div>

          <div className="space-y-3 text-sm">
            <div className="flex justify-between gap-3 text-gray-600">
              <span>جمع محصولات</span>
              <span>{formatOrderMoney(order.subtotal)}</span>
            </div>

            <div className="flex justify-between gap-3 text-gray-600">
              <span>هزینه ارسال</span>
              <span>{formatOrderMoney(order.shippingAmount)}</span>
            </div>

            <div className="flex justify-between gap-3 text-emerald-700">
              <span>تخفیف</span>
              <span>{formatOrderMoney(order.discountAmount)}</span>
            </div>

            <div className="border-t border-[#eae9e3] pt-3">
              <div className="flex justify-between gap-3 font-bold text-[#123f35]">
                <span>مبلغ نهایی</span>
                <span>{formatOrderMoney(order.totalAmount)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {order.note && (
        <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
          <h3 className="font-bold text-gray-800">توضیحات سفارش</h3>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-7 text-gray-600">
            {order.note}
          </p>
        </section>
      )}
    </div>
  );
}
