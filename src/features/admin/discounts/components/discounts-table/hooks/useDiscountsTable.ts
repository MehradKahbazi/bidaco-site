"use client";

import { useMemo, useState } from "react";

import {
  useAdminCouponList,
  useDeleteAdminCoupon,
  useUpdateAdminCoupon,
} from "../../../hooks/discounts.queries";

import type { AdminCoupon } from "../../../types/coupon-api.types";

import {
  matchesCouponStatus,
  type CouponStatusFilter,
} from "../utils/discounts-table.utils";

const PAGE_SIZE = 20;

/**
 * Manages administrative coupon table state and mutations.
 *
 * @returns Coupon table data, filters, pagination and action handlers.
 */
export function useDiscountsTable() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState<CouponStatusFilter>("all");
  const [page, setPage] = useState(1);
  const [selectedCoupon, setSelectedCoupon] = useState<AdminCoupon | null>(
    null,
  );
  const [notice, setNotice] = useState("");

  const activeFilter =
    status === "active" ? true : status === "inactive" ? false : undefined;

  const couponsQuery = useAdminCouponList({
    page,
    limit: PAGE_SIZE,
    search: search.trim() || undefined,
    active: activeFilter,
  });

  const deleteMutation = useDeleteAdminCoupon();
  const updateMutation = useUpdateAdminCoupon();

  const coupons = couponsQuery.data?.data ?? [];
  const pagination = couponsQuery.data?.meta;

  const filteredCoupons = useMemo(
    () => coupons.filter((coupon) => matchesCouponStatus(coupon, status)),
    [coupons, status],
  );

  const stats = useMemo(
    () => ({
      total: pagination?.total ?? 0,
      active: coupons.filter((coupon) => matchesCouponStatus(coupon, "active"))
        .length,
      inactive: coupons.filter((coupon) =>
        matchesCouponStatus(coupon, "inactive"),
      ).length,
      totalUsage: coupons.reduce(
        (total, coupon) => total + coupon.usedCount,
        0,
      ),
    }),
    [coupons, pagination?.total],
  );

  /**
   * Updates the search term and resets pagination.
   *
   * @param value - Search input value.
   * @returns Nothing.
   */
  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  /**
   * Changes the selected status filter.
   *
   * @param value - New status filter.
   * @returns Nothing.
   */
  const handleStatusChange = (value: CouponStatusFilter) => {
    setStatus(value);
    setPage(1);
  };

  /**
   * Deletes the currently selected coupon.
   *
   * @returns Resolves after the deletion request completes.
   */
  const handleDelete = async () => {
    if (!selectedCoupon) return;

    try {
      await deleteMutation.mutateAsync(selectedCoupon.id);

      setNotice(`کد تخفیف ${selectedCoupon.code} حذف شد.`);
      setSelectedCoupon(null);

      if (coupons.length === 1 && page > 1) {
        setPage((current) => current - 1);
      }
    } catch {
      setNotice("حذف کد تخفیف انجام نشد. دوباره تلاش کنید.");
    }
  };

  /**
   * Toggles the active state of a coupon through the API.
   *
   * @param coupon - Coupon to update.
   * @returns Resolves after the update request completes.
   */
  const handleToggleStatus = async (coupon: AdminCoupon) => {
    try {
      await updateMutation.mutateAsync({
        couponId: coupon.id,
        payload: {
          active: !coupon.active,
        },
      });

      setNotice(
        !coupon.active
          ? `کد ${coupon.code} فعال شد.`
          : `کد ${coupon.code} غیرفعال شد.`,
      );
    } catch {
      setNotice("تغییر وضعیت کد تخفیف انجام نشد.");
    }
  };

  return {
    coupons,
    filteredCoupons,
    pagination,
    page,
    pageSize: PAGE_SIZE,
    search,
    status,
    stats,
    selectedCoupon,
    notice,
    isLoading: couponsQuery.isLoading,
    isError: couponsQuery.isError,
    isDeleting: deleteMutation.isPending,
    updatingCouponId: updateMutation.isPending
      ? updateMutation.variables?.couponId
      : null,
    setPage,
    setSelectedCoupon,
    setNotice,
    handleSearchChange,
    handleStatusChange,
    handleDelete,
    handleToggleStatus,
  };
}
