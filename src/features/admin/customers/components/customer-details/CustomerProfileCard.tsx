import { CalendarDays, Mail, Phone, ShoppingBag, Wallet } from "lucide-react";

import type {
  AdminCustomerApi,
  AdminCustomerStatus,
} from "../../types/admin-customer-api.types";
import type { AdminCustomerPurchaseStats } from "../../types/admin-customer-detail-api.types";

import CustomerStatusAction from "./CustomerStatusAction";

/**
 * Formats a date using the Persian calendar.
 *
 * @param value ISO date value.
 * @returns Formatted Persian date.
 */
function formatDate(value: string): string {
  return new Intl.DateTimeFormat("fa-IR").format(new Date(value));
}

/**
 * Formats a monetary amount in Iranian toman.
 *
 * @param value Monetary amount.
 * @returns Formatted amount.
 */
function formatPrice(value: string): string {
  return `${Number(value).toLocaleString("fa-IR")} تومان`;
}

/**
 * Displays customer identity, contact details, purchase statistics,
 * and account status controls.
 *
 * @param props Customer and purchase information with status callbacks.
 * @returns Customer profile card.
 */
export default function CustomerProfileCard({
  customer,
  stats,
  isUpdatingStatus,
  onStatusChange,
}: {
  customer: AdminCustomerApi;
  stats: AdminCustomerPurchaseStats;
  isUpdatingStatus: boolean;
  onStatusChange: (status: AdminCustomerStatus) => void;
}) {
  const fullName =
    [customer.firstName, customer.lastName].filter(Boolean).join(" ").trim() ||
    "بدون نام";

  const initials = `${customer.firstName?.charAt(0) ?? ""}${customer.lastName?.charAt(0) ?? ""}`;

  const isActive = customer.status === "ACTIVE";

  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#edf4e9] text-xl font-bold text-[#123f35]">
          {initials || "؟"}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-bold text-[#123f35]">{fullName}</h2>

            <span
              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                isActive
                  ? "bg-green-50 text-green-700"
                  : "bg-red-50 text-red-600"
              }`}
            >
              {isActive ? "فعال" : "مسدود"}
            </span>
          </div>

          <p className="mt-2 flex items-center gap-2 text-sm text-gray-400">
            <CalendarDays size={15} />
            عضویت از {formatDate(customer.createdAt)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:min-w-64">
          <SummaryValue
            icon={<ShoppingBag size={16} />}
            label="تعداد سفارش"
            value={stats.totalOrders.toLocaleString("fa-IR")}
          />

          <SummaryValue
            icon={<Wallet size={16} />}
            label="مجموع خرید"
            value={formatPrice(stats.totalSpent)}
          />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[#f0efe9] pt-5 sm:grid-cols-2">
        <ContactItem
          icon={<Phone size={17} />}
          label="شماره موبایل"
          value={customer.mobile || "ثبت نشده"}
        />

        <ContactItem
          icon={<Mail size={17} />}
          label="ایمیل"
          value={customer.email || "ثبت نشده"}
        />
      </div>

      <CustomerStatusAction
        status={customer.status}
        isPending={isUpdatingStatus}
        onConfirm={onStatusChange}
      />
    </section>
  );
}

/**
 * Displays a customer purchase statistic.
 *
 * @param props Statistic label, value, and icon.
 * @returns Statistic card.
 */
function SummaryValue({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-[#f8f8f5] p-3">
      <div className="flex items-center gap-2 text-gray-400">
        {icon}
        <p className="text-xs">{label}</p>
      </div>

      <p className="mt-2 break-words text-sm font-bold text-[#123f35]">
        {value}
      </p>
    </div>
  );
}

/**
 * Displays one customer contact detail.
 *
 * @param props Contact label, value, and icon.
 * @returns Contact information row.
 */
function ContactItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-3">
      <span className="rounded-xl bg-[#edf4e9] p-2.5 text-[#123f35]">
        {icon}
      </span>

      <div className="min-w-0">
        <p className="text-xs text-gray-400">{label}</p>
        <p className="mt-1 break-all text-sm text-gray-700" dir="auto">
          {value}
        </p>
      </div>
    </div>
  );
}
