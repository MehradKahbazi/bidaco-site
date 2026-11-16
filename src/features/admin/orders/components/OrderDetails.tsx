"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Package,
  UserRound,
  MapPin,
  CreditCard,
  Clock3,
  Truck,
  CheckCircle2,
  Circle,
  Phone,
  Mail,
  Copy,
  ExternalLink,
  AlertCircle,
} from "lucide-react";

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

const statusOptions: OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
];

function SectionCard({
  title,
  icon: Icon,
  children,
  action,
}: {
  title: string;
  icon: typeof Package;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
      <div className="flex items-center justify-between gap-3 border-b border-[#eae9e3] px-4 py-4 sm:px-5">
        <div className="flex items-center gap-2.5">
          <Icon size={18} className="text-[#78936e]" />
          <h2 className="font-semibold text-[#123f35]">{title}</h2>
        </div>
        {action}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

function InfoRow({
  label,
  value,
  dir,
}: {
  label: string;
  value: string;
  dir?: "ltr" | "rtl";
}) {
  return (
    <div className="flex flex-col gap-1.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <span className="text-xs text-gray-500">{label}</span>
      <span
        dir={dir}
        className="text-sm font-medium text-gray-700 sm:text-left"
      >
        {value}
      </span>
    </div>
  );
}

function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ${orderStatusStyles[status]}`}
    >
      {orderStatusLabels[status]}
    </span>
  );
}

function PaymentBadge({ status }: { status: PaymentStatus }) {
  return (
    <span
      className={`inline-flex rounded-full px-3 py-1.5 text-xs font-medium ${paymentStatusStyles[status]}`}
    >
      {paymentStatusLabels[status]}
    </span>
  );
}

export default function OrderDetails({
  order: initialOrder,
}: {
  order: AdminOrder;
}) {
  const [order, setOrder] = useState(initialOrder);
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>(
    initialOrder.status,
  );
  const [notice, setNotice] = useState("");
  const [trackingCode, setTrackingCode] = useState(
    initialOrder.trackingCode ?? "",
  );

  const updateStatus = () => {
    if (selectedStatus === order.status) {
      setNotice("وضعیت سفارش تغییری نکرده است.");
      return;
    }

    const updatedAt = new Date().toLocaleString("fa-IR");

    setOrder((current) => ({
      ...current,
      status: selectedStatus,
      updatedAt,
      trackingCode:
        selectedStatus === "shipped"
          ? trackingCode.trim() || current.trackingCode
          : current.trackingCode,
      timeline: [
        ...current.timeline,
        {
          id: `T-${Date.now()}`,
          title: `تغییر وضعیت به ${orderStatusLabels[selectedStatus]}`,
          description: "وضعیت سفارش توسط مدیر تغییر کرد.",
          date: updatedAt,
          completed: true,
        },
      ],
    }));

    setNotice("وضعیت سفارش با موفقیت به‌روزرسانی شد.");
  };

  const copyText = async (value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setNotice("متن موردنظر کپی شد.");
    } catch {
      setNotice("امکان کپی کردن در این مرورگر وجود ندارد.");
    }
  };

  const totalQuantity = order.items.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <Link
            href="/admin/orders"
            className="mt-1 rounded-xl border border-[#eae9e3] p-2 text-gray-500 transition hover:bg-[#edf4e9] hover:text-[#123f35]"
            aria-label="بازگشت به سفارش‌ها"
          >
            <ArrowRight size={18} />
          </Link>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
                سفارش {order.orderNumber}
              </h1>
              <StatusBadge status={order.status} />
            </div>
            <p className="mt-1 text-sm text-gray-500">
              ثبت‌شده در {order.createdAt}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="flex h-10 items-center justify-center gap-2 rounded-xl border border-[#eae9e3] px-4 text-sm text-gray-600 transition hover:bg-gray-50"
        >
          <ExternalLink size={16} />
          چاپ سفارش
        </button>
      </div>

      {notice && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-[#dce9d6] bg-[#edf4e9] px-4 py-3 text-sm text-[#123f35]">
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice("")}
            className="text-xs text-[#78936e]"
          >
            بستن
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <div className="space-y-4 xl:col-span-2">
          <SectionCard
            title="اقلام سفارش"
            icon={Package}
            action={
              <span className="text-xs text-gray-400">
                {totalQuantity.toLocaleString("fa-IR")} عدد کالا
              </span>
            }
          >
            <div className="space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.productId}
                  className="flex flex-col gap-3 border-b border-[#f0efe9] pb-4 last:border-0 last:pb-0 sm:flex-row sm:items-center"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#78936e]">
                      <Package size={23} />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-gray-700">
                        {item.productName}
                      </p>
                      <p className="mt-1 text-xs text-gray-400" dir="ltr">
                        {item.sku}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:gap-1">
                    <span className="text-xs text-gray-400">
                      {item.quantity.toLocaleString("fa-IR")} عدد
                    </span>
                    <span className="text-sm font-semibold text-[#123f35]">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                    <span className="text-xs text-gray-400">
                      هر عدد: {formatPrice(item.price)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="اطلاعات ارسال" icon={MapPin}>
            <div className="space-y-1">
              <InfoRow
                label="تحویل‌گیرنده"
                value={order.shippingAddress.receiver}
              />
              <InfoRow
                label="شماره تماس"
                value={order.shippingAddress.phone}
                dir="ltr"
              />
              <InfoRow label="استان" value={order.shippingAddress.province} />
              <InfoRow label="شهر" value={order.shippingAddress.city} />
              <div className="border-t border-[#f0efe9] pt-3">
                <p className="text-xs text-gray-500">نشانی کامل</p>
                <p className="mt-2 text-sm leading-7 text-gray-700">
                  {order.shippingAddress.address}
                </p>
              </div>
              <InfoRow
                label="کد پستی"
                value={order.shippingAddress.postalCode}
                dir="ltr"
              />
              {order.trackingCode && (
                <div className="flex flex-col gap-2 border-t border-[#f0efe9] pt-3 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-xs text-gray-500">
                    کد رهگیری مرسوله
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-sm font-semibold text-[#123f35]"
                      dir="ltr"
                    >
                      {order.trackingCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => copyText(order.trackingCode!)}
                      className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 hover:text-[#123f35]"
                      aria-label="کپی کد رهگیری"
                    >
                      <Copy size={15} />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </SectionCard>

          <SectionCard title="روند سفارش" icon={Clock3}>
            <div className="space-y-0">
              {order.timeline.map((event, index) => (
                <div
                  key={event.id}
                  className="relative flex gap-3 pb-6 last:pb-0"
                >
                  <div className="relative flex w-6 shrink-0 justify-center">
                    {index !== order.timeline.length - 1 && (
                      <span
                        className={`absolute top-6 h-full w-px ${
                          event.completed ? "bg-[#78936e]" : "bg-gray-200"
                        }`}
                      />
                    )}
                    {event.completed ? (
                      <CheckCircle2
                        size={20}
                        className="relative z-10 text-[#78936e]"
                      />
                    ) : (
                      <Circle
                        size={20}
                        className="relative z-10 text-gray-300"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                      <p
                        className={`text-sm font-medium ${
                          event.completed ? "text-gray-700" : "text-gray-400"
                        }`}
                      >
                        {event.title}
                      </p>
                      <span className="text-xs text-gray-400">
                        {event.date}
                      </span>
                    </div>
                    {event.description && (
                      <p className="mt-1 text-xs leading-6 text-gray-500">
                        {event.description}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-4">
          <SectionCard title="به‌روزرسانی وضعیت" icon={Truck}>
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-xs text-gray-500">
                  وضعیت سفارش
                </label>
                <select
                  value={selectedStatus}
                  onChange={(event) =>
                    setSelectedStatus(event.target.value as OrderStatus)
                  }
                  className="h-11 w-full rounded-xl border border-[#eae9e3] bg-white px-3 text-sm outline-none focus:border-[#78936e]"
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status}>
                      {orderStatusLabels[status]}
                    </option>
                  ))}
                </select>
              </div>

              {selectedStatus === "shipped" && (
                <div>
                  <label className="mb-2 block text-xs text-gray-500">
                    کد رهگیری مرسوله
                  </label>
                  <input
                    value={trackingCode}
                    onChange={(event) => setTrackingCode(event.target.value)}
                    placeholder="کد رهگیری را وارد کن"
                    className="h-11 w-full rounded-xl border border-[#eae9e3] px-3 text-sm outline-none focus:border-[#78936e]"
                  />
                </div>
              )}

              <button
                type="button"
                onClick={updateStatus}
                className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 text-sm font-medium text-white transition hover:bg-[#1b5548]"
              >
                <CheckCircle2 size={17} />
                ثبت تغییرات
              </button>

              <p className="text-xs leading-6 text-gray-400">
                تغییر وضعیت در این نسخه فقط به‌صورت موقت در همین صفحه اعمال
                می‌شود.
              </p>
            </div>
          </SectionCard>

          <SectionCard title="اطلاعات مشتری" icon={UserRound}>
            <div className="space-y-3">
              <p className="font-semibold text-gray-700">
                {order.customer.name}
              </p>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <Phone size={15} />
                <span dir="ltr">{order.customer.phone}</span>
                <button
                  type="button"
                  onClick={() => copyText(order.customer.phone)}
                  className="mr-auto text-gray-400 hover:text-[#123f35]"
                  aria-label="کپی شماره تماس"
                >
                  <Copy size={14} />
                </button>
              </div>
              <div className="flex min-w-0 items-center gap-2 text-sm text-gray-500">
                <Mail size={15} className="shrink-0" />
                <span className="truncate" dir="ltr">
                  {order.customer.email}
                </span>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="اطلاعات پرداخت" icon={CreditCard}>
            <div className="space-y-1">
              <InfoRow label="روش پرداخت" value={order.paymentMethod} />
              <div className="flex items-center justify-between gap-3 border-b border-[#f0efe9] py-3">
                <span className="text-xs text-gray-500">وضعیت پرداخت</span>
                <PaymentBadge status={order.paymentStatus} />
              </div>
              <InfoRow
                label="مبلغ کالاها"
                value={formatPrice(order.subtotal)}
              />
              <InfoRow label="تخفیف" value={formatPrice(order.discount)} />
              <InfoRow
                label="هزینه ارسال"
                value={formatPrice(order.shippingCost)}
              />
              <div className="mt-2 flex items-center justify-between gap-3 border-t border-[#eae9e3] pt-4">
                <span className="text-sm font-semibold text-gray-700">
                  مبلغ نهایی
                </span>
                <span className="text-base font-bold text-[#123f35]">
                  {formatPrice(order.total)}
                </span>
              </div>
            </div>
          </SectionCard>

          {order.note && (
            <div className="rounded-2xl border border-amber-100 bg-amber-50 p-4">
              <div className="flex items-center gap-2 text-amber-700">
                <AlertCircle size={17} />
                <p className="text-sm font-semibold">یادداشت سفارش</p>
              </div>
              <p className="mt-2 text-sm leading-6 text-amber-800">
                {order.note}
              </p>
            </div>
          )}
        </div>
      </div>

      <div className="text-xs text-gray-400">
        آخرین به‌روزرسانی: {order.updatedAt}
      </div>
    </div>
  );
}
