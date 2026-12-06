"use client";

import { useState } from "react";

import { useAdminOrders } from "../../hooks/admin-orders.queries";

import OrdersHeader from "./OrdersHeader";
import OrdersStats from "./OrdersStats";
import OrdersFilters from "./OrdersFilters";
import OrdersTableContent from "./OrdersTableContent";

import type { AdminOrderStatus } from "../../types/admin-order-api.types";

/**
 * Number of orders displayed on each administrative listing page.
 */
const PAGE_SIZE = 20;

/**
 * Displays and manages the administrative orders listing.
 *
 * @remarks
 * This component owns listing filters and pagination state.
 * Data fetching and server-side filtering are handled by React Query.
 * Presentation is delegated to focused child components.
 *
 * @returns Complete administrative orders management listing.
 */
export default function OrdersTable() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<AdminOrderStatus | "">("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const { data, isLoading, isError, error, refetch, isFetching } =
    useAdminOrders({
      page,
      limit: PAGE_SIZE,
      search,
      status: statusFilter || undefined,
      fromDate: fromDate || undefined,
      toDate: toDate || undefined,
    });

  const orders = data?.items ?? [];
  const totalOrders = data?.meta.total ?? 0;
  const totalPages = data?.meta.totalPages ?? 0;

  const pendingOrders = orders.filter(
    (order) => order.status === "PENDING",
  ).length;

  const shippedOrders = orders.filter(
    (order) => order.status === "SHIPPED",
  ).length;

  const hasActiveFilters = Boolean(
    search.trim() || statusFilter || fromDate || toDate,
  );

  /**
   * Clears all filters and resets pagination.
   */
  const clearFilters = () => {
    setSearch("");
    setStatusFilter("");
    setFromDate("");
    setToDate("");
    setPage(1);
  };

  /**
   * Changes the current page within available pagination bounds.
   *
   * @param nextPage Requested page number.
   */
  const changePage = (nextPage: number) => {
    if (nextPage < 1 || (totalPages > 0 && nextPage > totalPages)) {
      return;
    }

    setPage(nextPage);
  };

  return (
    <div className="space-y-6" dir="rtl">
      <OrdersHeader onRefresh={() => refetch()} isRefreshing={isFetching} />

      <OrdersStats
        totalOrders={totalOrders}
        pendingOrders={pendingOrders}
        shippedOrders={shippedOrders}
      />

      <OrdersFilters
        search={search}
        status={statusFilter}
        fromDate={fromDate}
        toDate={toDate}
        showFilters={showFilters}
        hasActiveFilters={hasActiveFilters}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        onStatusChange={(value) => {
          setStatusFilter(value);
          setPage(1);
        }}
        onFromDateChange={(value) => {
          setFromDate(value);
          setPage(1);
        }}
        onToDateChange={(value) => {
          setToDate(value);
          setPage(1);
        }}
        onToggleFilters={() => setShowFilters((current) => !current)}
        onClear={clearFilters}
      />

      <OrdersTableContent
        orders={orders}
        total={totalOrders}
        page={page}
        totalPages={totalPages}
        isLoading={isLoading}
        isFetching={isFetching}
        errorMessage={
          isError
            ? error instanceof Error
              ? error.message
              : "دریافت سفارش‌ها با خطا مواجه شد."
            : null
        }
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearFilters}
        onPageChange={changePage}
        onRetry={() => refetch()}
      />
    </div>
  );
}
