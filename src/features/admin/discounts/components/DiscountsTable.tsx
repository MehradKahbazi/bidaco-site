"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  Search,
  Plus,
  TicketPercent,
  CheckCircle2,
  XCircle,
  Pencil,
  Trash2,
  Copy,
  X,
  Users,
} from "lucide-react";

import type { AdminDiscount, DiscountStatus } from "../types/discount.types";
import { mockDiscounts } from "../data/discounts.mock";

type FilterStatus = "all" | DiscountStatus | "expired" | "upcoming";

function formatPrice(value: number) {
  return `${value.toLocaleString("fa-IR")} تومان`;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("fa-IR").format(new Date(`${value}T12:00:00`));
}

function getDiscountState(discount: AdminDiscount) {
  const today = new Date().toISOString().slice(0, 10);

  if (discount.status === "inactive") {
    return "inactive";
  }

  if (discount.startDate > today) {
    return "upcoming";
  }

  if (discount.endDate < today) {
    return "expired";
  }

  if (
    discount.usageLimit !== undefined &&
    discount.usedCount >= discount.usageLimit
  ) {
    return "exhausted";
  }

  return "active";
}

const stateLabels: Record<string, string> = {
  active: "فعال",
  inactive: "غیرفعال",
  expired: "منقضی شده",
  upcoming: "شروع نشده",
  exhausted: "سقف استفاده تکمیل",
};

const stateStyles: Record<string, string> = {
  active: "bg-green-50 text-green-700",
  inactive: "bg-gray-100 text-gray-600",
  expired: "bg-red-50 text-red-600",
  upcoming: "bg-blue-50 text-blue-700",
  exhausted: "bg-amber-50 text-amber-700",
};

export default function DiscountsTable() {
  const [discounts, setDiscounts] = useState(mockDiscounts);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<FilterStatus>("all");
  const [selectedDiscount, setSelectedDiscount] =
    useState<AdminDiscount | null>(null);
  const [notice, setNotice] = useState("");

  const filteredDiscounts = useMemo(() => {
    return discounts.filter((discount) => {
      const matchesSearch =
        discount.code.toLowerCase().includes(search.toLowerCase()) ||
        discount.title.toLowerCase().includes(search.toLowerCase());

      const state = getDiscountState(discount);

      const matchesStatus =
        filterStatus === "all" ||
        (filterStatus === "active" && state === "active") ||
        (filterStatus === "inactive" && state === "inactive") ||
        (filterStatus === "expired" && state === "expired") ||
        (filterStatus === "upcoming" && state === "upcoming");

      return matchesSearch && matchesStatus;
    });
  }, [discounts, search, filterStatus]);

  const activeCount = discounts.filter(
    (item) => getDiscountState(item) === "active",
  ).length;

  const totalUsage = discounts.reduce(
    (total, item) => total + item.usedCount,
    0,
  );

  const handleDelete = () => {
    if (!selectedDiscount) return;

    setDiscounts((current) =>
      current.filter((item) => item.id !== selectedDiscount.id),
    );

    setNotice(`کد تخفیف ${selectedDiscount.code} حذف شد.`);
    setSelectedDiscount(null);
  };

  const handleToggleStatus = (discount: AdminDiscount) => {
    setDiscounts((current) =>
      current.map((item) =>
        item.id === discount.id
          ? {
              ...item,
              status: item.status === "active" ? "inactive" : "active",
            }
          : item,
      ),
    );

    setNotice(
      discount.status === "active"
        ? "کد تخفیف غیرفعال شد."
        : "کد تخفیف فعال شد.",
    );
  };

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setNotice(`کد ${code} کپی شد.`);
    } catch {
      setNotice("کپی کردن کد در این مرورگر امکان‌پذیر نیست.");
    }
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            کدهای تخفیف
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            مدیریت تخفیف‌ها و پیشنهادهای ویژه فروشگاه
          </p>
        </div>

        <Link
          href="/admin/discounts/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#0d3028]"
        >
          <Plus size={18} />
          ایجاد کد تخفیف
        </Link>
      </div>

      {notice && (
        <div className="flex items-center justify-between rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-800">
          <span>{notice}</span>
          <button onClick={() => setNotice("")} aria-label="بستن پیام">
            <X size={17} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="کل کدهای تخفیف"
          value={discounts.length}
          icon={<TicketPercent />}
        />
        <StatCard
          title="کدهای فعال"
          value={activeCount}
          icon={<CheckCircle2 />}
        />
        <StatCard title="مجموع استفاده" value={totalUsage} icon={<Users />} />
        <StatCard
          title="کدهای غیرفعال"
          value={discounts.filter((item) => item.status === "inactive").length}
          icon={<XCircle />}
        />
      </div>

      <div className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search
              size={18}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="جستجو بر اساس کد یا عنوان..."
              className="w-full rounded-xl border border-[#eae9e3] py-3 pr-10 pl-3 text-sm outline-none transition focus:border-[#78936e]"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {(
              [
                ["all", "همه"],
                ["active", "فعال"],
                ["inactive", "غیرفعال"],
                ["upcoming", "شروع نشده"],
                ["expired", "منقضی"],
              ] as [FilterStatus, string][]
            ).map(([value, label]) => (
              <button
                key={value}
                onClick={() => setFilterStatus(value)}
                className={`shrink-0 rounded-lg px-3 py-2 text-xs transition ${
                  filterStatus === value
                    ? "bg-[#123f35] text-white"
                    : "bg-[#f7f7f3] text-gray-600 hover:bg-[#edf4e9]"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 hidden overflow-x-auto md:block">
          <table className="w-full min-w-[850px] text-right text-sm">
            <thead>
              <tr className="border-b border-[#eae9e3] text-xs text-gray-500">
                <th className="px-3 py-4 font-medium">کد تخفیف</th>
                <th className="px-3 py-4 font-medium">میزان تخفیف</th>
                <th className="px-3 py-4 font-medium">حداقل سفارش</th>
                <th className="px-3 py-4 font-medium">استفاده</th>
                <th className="px-3 py-4 font-medium">بازه اعتبار</th>
                <th className="px-3 py-4 font-medium">وضعیت</th>
                <th className="px-3 py-4 font-medium">عملیات</th>
              </tr>
            </thead>

            <tbody>
              {filteredDiscounts.map((discount) => (
                <tr
                  key={discount.id}
                  className="border-b border-[#f0efe9] last:border-0"
                >
                  <td className="px-3 py-4">
                    <p className="font-semibold text-[#123f35]">
                      {discount.code}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {discount.title}
                    </p>
                  </td>

                  <td className="px-3 py-4 font-medium text-gray-700">
                    {discount.type === "percentage"
                      ? `${discount.value.toLocaleString("fa-IR")}٪`
                      : formatPrice(discount.value)}
                  </td>

                  <td className="px-3 py-4 text-gray-600">
                    {formatPrice(discount.minOrderAmount)}
                  </td>

                  <td className="px-3 py-4 text-gray-600">
                    {discount.usedCount.toLocaleString("fa-IR")}
                    {discount.usageLimit !== undefined
                      ? ` از ${discount.usageLimit.toLocaleString("fa-IR")}`
                      : " بار"}
                  </td>

                  <td className="px-3 py-4 text-xs text-gray-500">
                    <div>{formatDate(discount.startDate)}</div>
                    <div className="mt-1">{formatDate(discount.endDate)}</div>
                  </td>

                  <td className="px-3 py-4">
                    <StatusBadge state={getDiscountState(discount)} />
                  </td>

                  <td className="px-3 py-4">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => handleCopy(discount.code)}
                        title="کپی کد"
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                      >
                        <Copy size={16} />
                      </button>
                      <Link
                        href={`/admin/discounts/${discount.id}`}
                        title="ویرایش"
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                      >
                        <Pencil size={16} />
                      </Link>
                      <button
                        onClick={() => handleToggleStatus(discount)}
                        title={
                          discount.status === "active"
                            ? "غیرفعال کردن"
                            : "فعال کردن"
                        }
                        className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                      >
                        {discount.status === "active" ? (
                          <XCircle size={16} />
                        ) : (
                          <CheckCircle2 size={16} />
                        )}
                      </button>
                      <button
                        onClick={() => setSelectedDiscount(discount)}
                        title="حذف"
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredDiscounts.length === 0 && <EmptyState />}
        </div>

        <div className="mt-4 space-y-3 md:hidden">
          {filteredDiscounts.map((discount) => (
            <div
              key={discount.id}
              className="rounded-xl border border-[#eae9e3] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-bold text-[#123f35]">{discount.code}</p>
                  <p className="mt-1 text-xs text-gray-500">{discount.title}</p>
                </div>
                <StatusBadge state={getDiscountState(discount)} />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <InfoItem
                  label="میزان تخفیف"
                  value={
                    discount.type === "percentage"
                      ? `${discount.value.toLocaleString("fa-IR")}٪`
                      : formatPrice(discount.value)
                  }
                />
                <InfoItem
                  label="حداقل سفارش"
                  value={formatPrice(discount.minOrderAmount)}
                />
                <InfoItem
                  label="تعداد استفاده"
                  value={`${discount.usedCount.toLocaleString("fa-IR")}${
                    discount.usageLimit !== undefined
                      ? ` / ${discount.usageLimit.toLocaleString("fa-IR")}`
                      : ""
                  }`}
                />
                <InfoItem
                  label="پایان اعتبار"
                  value={formatDate(discount.endDate)}
                />
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#f0efe9] pt-3">
                <button
                  onClick={() => handleCopy(discount.code)}
                  className="flex items-center gap-1 text-xs text-gray-500"
                >
                  <Copy size={14} />
                  کپی کد
                </button>

                <div className="flex items-center gap-2">
                  <Link
                    href={`/admin/discounts/${discount.id}`}
                    className="rounded-lg bg-[#edf4e9] p-2 text-[#123f35]"
                    aria-label="ویرایش تخفیف"
                  >
                    <Pencil size={16} />
                  </Link>
                  <button
                    onClick={() => setSelectedDiscount(discount)}
                    className="rounded-lg bg-red-50 p-2 text-red-600"
                    aria-label="حذف تخفیف"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredDiscounts.length === 0 && <EmptyState />}
        </div>
      </div>

      {selectedDiscount && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-[#123f35]">حذف کد تخفیف</h2>
              <button
                onClick={() => setSelectedDiscount(null)}
                aria-label="بستن"
              >
                <X size={19} />
              </button>
            </div>

            <p className="mt-4 text-sm leading-7 text-gray-600">
              آیا از حذف کد{" "}
              <strong className="text-[#123f35]">
                {selectedDiscount.code}
              </strong>{" "}
              مطمئن هستید؟
            </p>

            <div className="mt-6 flex gap-2">
              <button
                onClick={() => setSelectedDiscount(null)}
                className="flex-1 rounded-xl border border-[#eae9e3] py-3 text-sm"
              >
                انصراف
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 rounded-xl bg-red-600 py-3 text-sm text-white"
              >
                حذف تخفیف
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">{title}</span>
        <span className="rounded-xl bg-[#edf4e9] p-2 text-[#123f35]">
          {icon}
        </span>
      </div>
      <p className="mt-4 text-2xl font-bold text-[#123f35]">
        {value.toLocaleString("fa-IR")}
      </p>
    </div>
  );
}

function StatusBadge({ state }: { state: string }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium ${stateStyles[state]}`}
    >
      {stateLabels[state]}
    </span>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-gray-400">{label}</p>
      <p className="mt-1 font-medium text-gray-700">{value}</p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="py-12 text-center text-sm text-gray-400">
      <TicketPercent className="mx-auto mb-3" size={30} />
      تخفیفی با این مشخصات پیدا نشد.
    </div>
  );
}
