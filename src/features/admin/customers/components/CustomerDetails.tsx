"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Ban,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  ShoppingBag,
  UserRound,
  X,
} from "lucide-react";

import type { AdminCustomer, CustomerStatus } from "../types/customer.types";

type CustomerDetailsProps = {
  customer: AdminCustomer;
};

const orderStatusLabels: Record<string, string> = {
  pending: "در انتظار پرداخت",
  confirmed: "تأیید شده",
  processing: "در حال پردازش",
  shipped: "ارسال شده",
  delivered: "تحویل شده",
  cancelled: "لغو شده",
  returned: "مرجوع شده",
};

const orderStatusStyles: Record<string, string> = {
  pending: "bg-amber-50 text-amber-700",
  confirmed: "bg-blue-50 text-blue-700",
  processing: "bg-indigo-50 text-indigo-700",
  shipped: "bg-violet-50 text-violet-700",
  delivered: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-600",
  returned: "bg-gray-100 text-gray-600",
};

const customerStatusLabels: Record<CustomerStatus, string> = {
  active: "فعال",
  inactive: "غیرفعال",
  blocked: "مسدود",
};

function formatPrice(value: number) {
  return `${value.toLocaleString("fa-IR")} تومان`;
}

function formatDate(value?: string) {
  if (!value) return "—";

  return new Intl.DateTimeFormat("fa-IR").format(new Date(`${value}T12:00:00`));
}

export default function CustomerDetails({
  customer: initialCustomer,
}: CustomerDetailsProps) {
  const [customer, setCustomer] = useState(initialCustomer);
  const [showStatusModal, setShowStatusModal] = useState(false);
  const [notice, setNotice] = useState("");
  const [note, setNote] = useState(initialCustomer.note ?? "");

  const toggleStatus = () => {
    const nextStatus = customer.status === "blocked" ? "active" : "blocked";

    setCustomer((current) => ({
      ...current,
      status: nextStatus,
    }));

    setShowStatusModal(false);
    setNotice(
      nextStatus === "blocked" ? "حساب مشتری مسدود شد." : "حساب مشتری فعال شد.",
    );
  };

  const copyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setNotice(`${label} کپی شد.`);
    } catch {
      setNotice("کپی کردن در این مرورگر امکان‌پذیر نیست.");
    }
  };

  const saveNote = () => {
    setCustomer((current) => ({
      ...current,
      note: note.trim(),
    }));
    setNotice("یادداشت مشتری به‌صورت آزمایشی ذخیره شد.");
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/customers"
            className="rounded-xl border border-[#eae9e3] p-2 text-gray-500 hover:bg-white"
            aria-label="بازگشت به مشتریان"
          >
            <ArrowRight size={19} />
          </Link>

          <div>
            <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
              جزئیات مشتری
            </h1>
            <p className="mt-1 text-sm text-gray-500">{customer.id}</p>
          </div>
        </div>

        <button
          onClick={() => setShowStatusModal(true)}
          className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium ${
            customer.status === "blocked"
              ? "bg-green-50 text-green-700 hover:bg-green-100"
              : "bg-red-50 text-red-600 hover:bg-red-100"
          }`}
        >
          {customer.status === "blocked" ? (
            <CheckCircle2 size={17} />
          ) : (
            <Ban size={17} />
          )}
          {customer.status === "blocked" ? "فعال‌سازی حساب" : "مسدود کردن حساب"}
        </button>
      </div>

      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-800">
          <span>{notice}</span>
          <button onClick={() => setNotice("")} aria-label="بستن پیام">
            <X size={17} />
          </button>
        </div>
      )}

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#edf4e9] text-xl font-bold text-[#123f35]">
            {customer.firstName.charAt(0)}
            {customer.lastName.charAt(0)}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg font-bold text-[#123f35]">
                {customer.firstName} {customer.lastName}
              </h2>
              <span className="rounded-full bg-[#f7f7f3] px-2.5 py-1 text-xs text-gray-500">
                {customerStatusLabels[customer.status]}
              </span>
            </div>

            <p className="mt-2 text-sm text-gray-400">
              عضویت از {formatDate(customer.createdAt)}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:min-w-64">
            <SummaryValue
              label="تعداد سفارش"
              value={customer.totalOrders.toLocaleString("fa-IR")}
            />
            <SummaryValue
              label="مجموع خرید"
              value={formatPrice(customer.totalSpent)}
            />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#f0efe9] pt-5 sm:grid-cols-2">
          <ContactItem
            icon={<Phone size={17} />}
            label="شماره موبایل"
            value={customer.phone}
            onCopy={() => copyText(customer.phone, "شماره موبایل")}
          />
          <ContactItem
            icon={<Mail size={17} />}
            label="ایمیل"
            value={customer.email || "ثبت نشده"}
            onCopy={() => customer.email && copyText(customer.email, "ایمیل")}
          />
        </div>
      </section>

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
        <SectionTitle
          icon={<ShoppingBag size={19} />}
          title="سفارش‌های مشتری"
          count={customer.orders.length}
        />

        {customer.orders.length === 0 ? (
          <EmptyMessage message="این مشتری هنوز سفارشی ثبت نکرده است." />
        ) : (
          <div className="mt-5 space-y-3">
            {customer.orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-col gap-3 rounded-xl border border-[#f0efe9] p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-[#123f35]">
                    سفارش #{order.orderNumber}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {formatDate(order.createdAt)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                  <span className="text-sm font-medium text-gray-700">
                    {formatPrice(order.total)}
                  </span>

                  <span
                    className={`rounded-full px-2.5 py-1 text-xs ${
                      orderStatusStyles[order.status]
                    }`}
                  >
                    {orderStatusLabels[order.status]}
                  </span>

                  <Link
                    href={`/admin/orders/${order.id}`}
                    className="rounded-lg bg-[#edf4e9] px-3 py-2 text-xs font-medium text-[#123f35]"
                  >
                    جزئیات سفارش
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
        <SectionTitle
          icon={<MapPin size={19} />}
          title="آدرس‌های ثبت‌شده"
          count={customer.addresses.length}
        />

        {customer.addresses.length === 0 ? (
          <EmptyMessage message="آدرسی برای این مشتری ثبت نشده است." />
        ) : (
          <div className="mt-5 grid grid-cols-1 gap-3 lg:grid-cols-2">
            {customer.addresses.map((address) => (
              <div
                key={address.id}
                className="rounded-xl border border-[#f0efe9] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-semibold text-[#123f35]">
                    {address.title}
                  </p>
                  <span className="text-xs text-gray-400">{address.id}</span>
                </div>

                <p className="mt-3 text-sm text-gray-600">
                  گیرنده: {address.receiver}
                </p>
                <p className="mt-2 text-sm leading-7 text-gray-600">
                  {address.province}، {address.city}، {address.address}
                </p>
                <p className="mt-2 text-xs text-gray-400">
                  کد پستی: {address.postalCode}
                </p>
                <p className="mt-1 text-xs text-gray-400" dir="ltr">
                  {address.phone}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
        <SectionTitle icon={<UserRound size={19} />} title="یادداشت داخلی" />

        <p className="mt-2 text-xs text-gray-400">
          این یادداشت فقط برای مدیران فروشگاه نمایش داده می‌شود.
        </p>

        <textarea
          value={note}
          onChange={(event) => setNote(event.target.value)}
          rows={4}
          placeholder="یادداشت درباره این مشتری..."
          className="mt-4 w-full resize-y rounded-xl border border-[#eae9e3] p-3 text-sm outline-none focus:border-[#78936e]"
        />

        <div className="mt-3 flex justify-end">
          <button
            onClick={saveNote}
            className="rounded-xl bg-[#123f35] px-5 py-3 text-sm font-medium text-white hover:bg-[#0d3028]"
          >
            ذخیره یادداشت
          </button>
        </div>
      </section>

      {showStatusModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
            <h2 className="font-bold text-[#123f35]">
              {customer.status === "blocked"
                ? "فعال‌سازی حساب مشتری"
                : "مسدود کردن حساب مشتری"}
            </h2>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              {customer.status === "blocked"
                ? "با فعال‌سازی حساب، مشتری دوباره می‌تواند از فروشگاه استفاده کند."
                : "با مسدود کردن حساب، مشتری نباید بتواند از امکانات حساب خود استفاده کند."}
            </p>

            <div className="mt-6 flex gap-2">
              <button
                onClick={() => setShowStatusModal(false)}
                className="flex-1 rounded-xl border border-[#eae9e3] py-3 text-sm"
              >
                انصراف
              </button>
              <button
                onClick={toggleStatus}
                className="flex-1 rounded-xl bg-[#123f35] py-3 text-sm text-white"
              >
                تأیید
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryValue({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[#f8f8f5] p-3">
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-2 break-words text-sm font-bold text-[#123f35]">
        {value}
      </p>
    </div>
  );
}

function ContactItem({
  icon,
  label,
  value,
  onCopy,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  onCopy: () => void;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="rounded-xl bg-[#edf4e9] p-2.5 text-[#123f35]">
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="mt-1 break-all text-sm text-gray-700" dir="auto">
          {value}
        </p>
      </div>
      {value !== "ثبت نشده" && (
        <button
          onClick={onCopy}
          className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
          aria-label={`کپی ${label}`}
        >
          <Copy size={16} />
        </button>
      )}
    </div>
  );
}

function SectionTitle({
  icon,
  title,
  count,
}: {
  icon: React.ReactNode;
  title: string;
  count?: number;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className="text-[#78936e]">{icon}</span>
      <h2 className="font-bold text-[#123f35]">{title}</h2>
      {count !== undefined && (
        <span className="rounded-full bg-[#f7f7f3] px-2 py-0.5 text-xs text-gray-500">
          {count.toLocaleString("fa-IR")}
        </span>
      )}
    </div>
  );
}

function EmptyMessage({ message }: { message: string }) {
  return <p className="py-8 text-center text-sm text-gray-400">{message}</p>;
}
