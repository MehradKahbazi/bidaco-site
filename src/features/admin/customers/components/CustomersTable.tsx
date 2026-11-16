"use client";

import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import {
  Search,
  Users,
  UserCheck,
  UserX,
  ShoppingBag,
  Eye,
  X,
} from "lucide-react";

import { mockCustomers } from "../data/customers.mock";
import type { AdminCustomer, CustomerStatus } from "../types/customer.types";

type StatusFilter = "all" | CustomerStatus;

const statusLabels: Record<CustomerStatus, string> = {
  active: "فعال",
  inactive: "غیرفعال",
  blocked: "مسدود",
};

const statusStyles: Record<CustomerStatus, string> = {
  active: "bg-green-50 text-green-700",
  inactive: "bg-gray-100 text-gray-600",
  blocked: "bg-red-50 text-red-600",
};

function formatPrice(value: number) {
  return `${value.toLocaleString("fa-IR")} تومان`;
}

function formatDate(value?: string) {
  if (!value) return "—";

  return new Intl.DateTimeFormat("fa-IR").format(new Date(`${value}T12:00:00`));
}

export default function CustomersTable() {
  const [customers, setCustomers] = useState(mockCustomers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [selectedCustomer, setSelectedCustomer] =
    useState<AdminCustomer | null>(null);
  const [notice, setNotice] = useState("");

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const fullName = `${customer.firstName} ${customer.lastName}`;

      const matchesSearch =
        fullName.toLowerCase().includes(search.toLowerCase()) ||
        customer.phone.includes(search) ||
        customer.email.toLowerCase().includes(search.toLowerCase()) ||
        customer.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all" || customer.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [customers, search, statusFilter]);

  const activeCount = customers.filter(
    (item) => item.status === "active",
  ).length;

  const blockedCount = customers.filter(
    (item) => item.status === "blocked",
  ).length;

  const totalOrders = customers.reduce(
    (total, item) => total + item.totalOrders,
    0,
  );

  const handleToggleStatus = (customer: AdminCustomer) => {
    const nextStatus = customer.status === "blocked" ? "active" : "blocked";

    setCustomers((current) =>
      current.map((item) =>
        item.id === customer.id ? { ...item, status: nextStatus } : item,
      ),
    );

    setSelectedCustomer(null);
    setNotice(
      nextStatus === "blocked"
        ? `حساب ${customer.firstName} ${customer.lastName} مسدود شد.`
        : `حساب ${customer.firstName} ${customer.lastName} فعال شد.`,
    );
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div>
        <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
          مدیریت مشتریان
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          مشاهده و مدیریت اطلاعات مشتریان فروشگاه
        </p>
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
          title="کل مشتریان"
          value={customers.length}
          icon={<Users />}
        />
        <StatCard
          title="مشتریان فعال"
          value={activeCount}
          icon={<UserCheck />}
        />
        <StatCard title="مشتریان مسدود" value={blockedCount} icon={<UserX />} />
        <StatCard
          title="مجموع سفارش‌ها"
          value={totalOrders}
          icon={<ShoppingBag />}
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
              placeholder="نام، موبایل، ایمیل یا شناسه مشتری..."
              className="w-full rounded-xl border border-[#eae9e3] py-3 pr-10 pl-3 text-sm outline-none focus:border-[#78936e]"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-1">
            {(
              [
                ["all", "همه"],
                ["active", "فعال"],
                ["inactive", "غیرفعال"],
                ["blocked", "مسدود"],
              ] as [StatusFilter, string][]
            ).map(([value, label]) => (
              <button
                key={value}
                onClick={() => setStatusFilter(value)}
                className={`shrink-0 rounded-lg px-3 py-2 text-xs transition ${
                  statusFilter === value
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
                <th className="px-3 py-4 font-medium">مشتری</th>
                <th className="px-3 py-4 font-medium">اطلاعات تماس</th>
                <th className="px-3 py-4 font-medium">تعداد سفارش</th>
                <th className="px-3 py-4 font-medium">مجموع خرید</th>
                <th className="px-3 py-4 font-medium">آخرین سفارش</th>
                <th className="px-3 py-4 font-medium">وضعیت</th>
                <th className="px-3 py-4 font-medium">جزئیات</th>
              </tr>
            </thead>

            <tbody>
              {filteredCustomers.map((customer) => (
                <tr
                  key={customer.id}
                  className="border-b border-[#f0efe9] last:border-0"
                >
                  <td className="px-3 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar customer={customer} />
                      <div>
                        <p className="font-semibold text-[#123f35]">
                          {customer.firstName} {customer.lastName}
                        </p>
                        <p className="mt-1 text-xs text-gray-400">
                          {customer.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-3 py-4 text-gray-600">
                    <p dir="ltr" className="text-right">
                      {customer.phone}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">
                      {customer.email}
                    </p>
                  </td>

                  <td className="px-3 py-4 text-gray-600">
                    {customer.totalOrders.toLocaleString("fa-IR")}
                  </td>

                  <td className="px-3 py-4 font-medium text-gray-700">
                    {formatPrice(customer.totalSpent)}
                  </td>

                  <td className="px-3 py-4 text-gray-500">
                    {formatDate(customer.lastOrderAt)}
                  </td>

                  <td className="px-3 py-4">
                    <StatusBadge status={customer.status} />
                  </td>

                  <td className="px-3 py-4">
                    <Link
                      href={`/admin/customers/${customer.id}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-[#edf4e9] px-3 py-2 text-xs font-medium text-[#123f35] hover:bg-[#dfeada]"
                    >
                      <Eye size={15} />
                      مشاهده
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredCustomers.length === 0 && <EmptyState />}
        </div>

        <div className="mt-4 space-y-3 md:hidden">
          {filteredCustomers.map((customer) => (
            <div
              key={customer.id}
              className="rounded-xl border border-[#eae9e3] p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar customer={customer} />
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[#123f35]">
                      {customer.firstName} {customer.lastName}
                    </p>
                    <p className="mt-1 text-xs text-gray-400">{customer.id}</p>
                  </div>
                </div>
                <StatusBadge status={customer.status} />
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <InfoItem label="شماره موبایل" value={customer.phone} />
                <InfoItem
                  label="تعداد سفارش"
                  value={customer.totalOrders.toLocaleString("fa-IR")}
                />
                <InfoItem
                  label="مجموع خرید"
                  value={formatPrice(customer.totalSpent)}
                />
                <InfoItem
                  label="آخرین سفارش"
                  value={formatDate(customer.lastOrderAt)}
                />
              </div>

              <Link
                href={`/admin/customers/${customer.id}`}
                className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#edf4e9] py-2.5 text-xs font-medium text-[#123f35]"
              >
                <Eye size={15} />
                مشاهده جزئیات مشتری
              </Link>
            </div>
          ))}

          {filteredCustomers.length === 0 && <EmptyState />}
        </div>
      </div>

      {selectedCustomer && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
            <h2 className="font-bold text-[#123f35]">تغییر وضعیت حساب</h2>
            <p className="mt-4 text-sm leading-7 text-gray-600">
              آیا می‌خواهید حساب{" "}
              <strong>
                {selectedCustomer.firstName} {selectedCustomer.lastName}
              </strong>{" "}
              را {selectedCustomer.status === "blocked" ? "فعال" : "مسدود"}{" "}
              کنید؟
            </p>

            <div className="mt-6 flex gap-2">
              <button
                onClick={() => setSelectedCustomer(null)}
                className="flex-1 rounded-xl border border-[#eae9e3] py-3 text-sm"
              >
                انصراف
              </button>
              <button
                onClick={() => handleToggleStatus(selectedCustomer)}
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

function Avatar({ customer }: { customer: AdminCustomer }) {
  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf4e9] text-sm font-bold text-[#123f35]">
      {customer.firstName.charAt(0)}
      {customer.lastName.charAt(0)}
    </div>
  );
}

function StatusBadge({ status }: { status: CustomerStatus }) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <p className="text-gray-400">{label}</p>
      <p className="mt-1 break-words font-medium text-gray-700">{value}</p>
    </div>
  );
}

function EmptyState() {
  return (
    <div className="py-12 text-center text-sm text-gray-400">
      <Users className="mx-auto mb-3" size={30} />
      مشتری‌ای با این مشخصات پیدا نشد.
    </div>
  );
}
