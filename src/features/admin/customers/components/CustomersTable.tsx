"use client";

import { useState } from "react";

import { useAdminCustomers } from "../hooks/admin-customers.queries";
import type { AdminCustomerStatus } from "../types/admin-customer-api.types";

import CustomersPageHeader from "./customers-table/CustomersPageHeader";
import CustomersFilters from "./customers-table/CustomersFilters";
import CustomersDesktopTable from "./customers-table/CustomersDesktopTable";
import CustomerMobileCard from "./customers-table/CustomerMobileCard";
import CustomersPagination from "./customers-table/CustomersPagination";
import CustomersEmptyState from "./customers-table/CustomersEmptyState";

const PAGE_SIZE = 20;

/**
 * Renders the administrative customer management page.
 *
 * Customer data, search, filtering, and pagination are handled
 * through the administrative customers API.
 *
 * @returns Complete customer management interface.
 */
export default function CustomersTable() {
  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<AdminCustomerStatus | undefined>();
  const [page, setPage] = useState(1);

  const { data, isLoading, isFetching, isError, error, refetch } =
    useAdminCustomers({
      page,
      limit: PAGE_SIZE,
      search,
      status,
    });

  const customers = data?.items ?? [];
  const pagination = data?.meta;

  const submitSearch = () => {
    setPage(1);
    setSearch(searchInput.trim());
  };

  const changeStatus = (value: AdminCustomerStatus | undefined) => {
    setPage(1);
    setStatus(value);
  };

  const resetFilters = () => {
    setSearchInput("");
    setSearch("");
    setStatus(undefined);
    setPage(1);
  };

  const hasFilters = Boolean(search) || Boolean(status);

  return (
    <div className="space-y-6" dir="rtl">
      <CustomersPageHeader total={pagination?.total ?? 0} />

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
        <CustomersFilters
          searchInput={searchInput}
          status={status}
          isLoading={isFetching}
          hasFilters={hasFilters}
          onSearchInputChange={setSearchInput}
          onSearch={submitSearch}
          onStatusChange={changeStatus}
          onReset={resetFilters}
        />

        {isError && (
          <div className="mt-5 flex flex-col items-center gap-3 rounded-xl border border-red-100 bg-red-50 p-5 text-center">
            <p className="text-sm text-red-700">
              {error instanceof Error
                ? error.message
                : "دریافت فهرست مشتریان با خطا مواجه شد."}
            </p>

            <button
              type="button"
              onClick={() => void refetch()}
              className="rounded-lg bg-white px-4 py-2 text-xs font-medium text-red-700"
            >
              تلاش مجدد
            </button>
          </div>
        )}

        {!isError && isLoading && (
          <div className="py-16 text-center text-sm text-gray-400">
            در حال دریافت فهرست مشتریان...
          </div>
        )}

        {!isError && !isLoading && (
          <>
            {customers.length > 0 ? (
              <>
                <CustomersDesktopTable customers={customers} />

                <div className="mt-4 space-y-3 md:hidden">
                  {customers.map((customer) => (
                    <CustomerMobileCard key={customer.id} customer={customer} />
                  ))}
                </div>
              </>
            ) : (
              <CustomersEmptyState />
            )}

            {pagination && (
              <CustomersPagination
                page={page}
                totalPages={pagination.totalPages}
                isLoading={isFetching}
                onPrevious={() =>
                  setPage((current) => Math.max(1, current - 1))
                }
                onNext={() =>
                  setPage((current) =>
                    Math.min(pagination.totalPages, current + 1),
                  )
                }
              />
            )}
          </>
        )}
      </section>
    </div>
  );
}
