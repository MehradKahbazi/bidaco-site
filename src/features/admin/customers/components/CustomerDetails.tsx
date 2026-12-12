"use client";

import CustomerAddressesSection from "./customer-details/CustomerAddressesSection";
import CustomerDetailsHeader from "./customer-details/CustomerDetailsHeader";
import CustomerOrdersSection from "./customer-details/CustomerOrdersSection";
import CustomerProfileCard from "./customer-details/CustomerProfileCard";

import { useAdminCustomer } from "../hooks/admin-customers.queries";

/**
 * Renders the administrative details page for one customer.
 *
 * Customer information, saved addresses, and order history
 * are retrieved from the administrative customer API.
 *
 * @param props - Customer identifier.
 * @returns Customer details page.
 */
export default function CustomerDetails({
  customerId,
}: {
  customerId: number;
}) {
  const { data, isLoading, isError, error, refetch, isFetching } =
    useAdminCustomer(customerId);

  if (isLoading) {
    return (
      <div className="space-y-6" dir="rtl">
        <CustomerDetailsHeader customerId={customerId} />

        <div className="animate-pulse space-y-4">
          <div className="h-48 rounded-2xl bg-gray-100" />
          <div className="h-64 rounded-2xl bg-gray-100" />
          <div className="h-48 rounded-2xl bg-gray-100" />
        </div>
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="space-y-6" dir="rtl">
        <CustomerDetailsHeader customerId={customerId} />

        <div className="rounded-2xl border border-red-100 bg-red-50 p-6 text-center">
          <p className="text-sm text-red-700">
            {error instanceof Error
              ? error.message
              : "دریافت اطلاعات مشتری با خطا مواجه شد."}
          </p>

          <button
            type="button"
            onClick={() => void refetch()}
            disabled={isFetching}
            className="mt-4 rounded-lg bg-white px-4 py-2 text-xs font-medium text-red-700 disabled:opacity-50"
          >
            تلاش مجدد
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6" dir="rtl">
      <CustomerDetailsHeader customerId={customerId} />

      <CustomerProfileCard customer={data.customer} stats={data.stats} />

      <CustomerOrdersSection orders={data.orders} />

      <CustomerAddressesSection addresses={data.addresses} />
    </div>
  );
}
