import Link from "next/link";
import { Eye } from "lucide-react";

import type { AdminCustomerApi } from "../../types/admin-customer-api.types";

import CustomerStatusBadge from "./CustomerStatusBadge";

interface CustomersDesktopTableProps {
  customers: AdminCustomerApi[];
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
 * Renders the desktop customer listing table.
 *
 * @param props - Customers to display.
 * @returns Desktop customer table.
 */
export default function CustomersDesktopTable({
  customers,
}: CustomersDesktopTableProps) {
  return (
    <div className="mt-5 hidden overflow-x-auto md:block">
      <table className="w-full min-w-[780px] text-right text-sm">
        <thead>
          <tr className="border-b border-[#eae9e3] text-xs text-gray-500">
            <th className="px-3 py-4 font-medium">مشتری</th>
            <th className="px-3 py-4 font-medium">شماره موبایل</th>
            <th className="px-3 py-4 font-medium">ایمیل</th>
            <th className="px-3 py-4 font-medium">تاریخ ثبت‌نام</th>
            <th className="px-3 py-4 font-medium">وضعیت</th>
            <th className="px-3 py-4 font-medium">جزئیات</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer) => {
            const fullName = getCustomerName(customer);

            return (
              <tr
                key={customer.id}
                className="border-b border-[#f0efe9] last:border-0"
              >
                <td className="px-3 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#edf4e9] text-sm font-bold text-[#123f35]">
                      {customer.firstName?.charAt(0) ?? ""}
                      {customer.lastName?.charAt(0) ?? ""}
                    </div>

                    <div>
                      <p className="font-semibold text-[#123f35]">{fullName}</p>
                      <p className="mt-1 text-xs text-gray-400">
                        شناسه: {customer.id.toLocaleString("fa-IR")}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-3 py-4 text-gray-600" dir="ltr">
                  {customer.mobile || "—"}
                </td>

                <td className="px-3 py-4 text-gray-600">
                  {customer.email || "—"}
                </td>

                <td className="px-3 py-4 text-gray-500">
                  {new Intl.DateTimeFormat("fa-IR").format(
                    new Date(customer.createdAt),
                  )}
                </td>

                <td className="px-3 py-4">
                  <CustomerStatusBadge status={customer.status} />
                </td>

                <td className="px-3 py-4">
                  <Link
                    href={`/admin/customers/${customer.id}`}
                    className="inline-flex items-center gap-1 rounded-lg bg-[#edf4e9] px-3 py-2 text-xs font-medium text-[#123f35] transition hover:bg-[#dfeada]"
                  >
                    <Eye size={15} />
                    مشاهده
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
