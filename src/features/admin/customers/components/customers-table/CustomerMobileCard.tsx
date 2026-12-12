import Link from "next/link";
import { Eye } from "lucide-react";

import type { AdminCustomerApi } from "../../types/admin-customer-api.types";

import CustomerStatusBadge from "./CustomerStatusBadge";

interface CustomerMobileCardProps {
  customer: AdminCustomerApi;
}

/**
 * Returns the customer's full name.
 *
 * @param customer - Customer data.
 * @returns Full name or fallback label.
 */
function getCustomerName(customer: AdminCustomerApi): string {
  return (
    [customer.firstName, customer.lastName].filter(Boolean).join(" ").trim() ||
    "بدون نام"
  );
}

/**
 * Renders a customer card for mobile layouts.
 *
 * @param props - Customer to display.
 * @returns Mobile customer card.
 */
export default function CustomerMobileCard({
  customer,
}: CustomerMobileCardProps) {
  return (
    <div className="rounded-xl border border-[#eae9e3] p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf4e9] text-sm font-bold text-[#123f35]">
            {customer.firstName?.charAt(0) ?? ""}
            {customer.lastName?.charAt(0) ?? ""}
          </div>

          <div className="min-w-0">
            <p className="truncate font-semibold text-[#123f35]">
              {getCustomerName(customer)}
            </p>

            <p className="mt-1 text-xs text-gray-400">
              شناسه: {customer.id.toLocaleString("fa-IR")}
            </p>
          </div>
        </div>

        <CustomerStatusBadge status={customer.status} />
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3 text-xs">
        <div>
          <p className="text-gray-400">شماره موبایل</p>
          <p className="mt-1 font-medium text-gray-700" dir="ltr">
            {customer.mobile || "—"}
          </p>
        </div>

        <div>
          <p className="text-gray-400">ایمیل</p>
          <p className="mt-1 break-all font-medium text-gray-700">
            {customer.email || "—"}
          </p>
        </div>

        <div>
          <p className="text-gray-400">تاریخ ثبت‌نام</p>
          <p className="mt-1 font-medium text-gray-700">
            {new Intl.DateTimeFormat("fa-IR").format(
              new Date(customer.createdAt),
            )}
          </p>
        </div>
      </div>

      <Link
        href={`/admin/customers/${customer.id}`}
        className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#edf4e9] py-2.5 text-xs font-medium text-[#123f35]"
      >
        <Eye size={15} />
        مشاهده جزئیات مشتری
      </Link>
    </div>
  );
}
