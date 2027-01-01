"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

import type { AdminBanner } from "../types/banner.types";
import {
  useAdminBanners,
  useDeleteAdminBanner,
  useUpdateAdminBanner,
} from "../hooks/use-banners";

import BannerStats from "./banners-table/BannerStats";
import BannerFilters from "./banners-table/BannerFilters";
import BannersDesktopTable from "./banners-table/BannersDesktopTable";
import BannersMobileList from "./banners-table/BannersMobileList";
import BannerDeleteDialog from "./banners-table/BannerDeleteDialog";

import type {
  BannerPlacementFilter,
  BannerStatusFilter,
} from "./banners-table/banners-table.types";

/**
 * Manages the administrative banner list and its API-backed actions.
 *
 * @returns The banner management interface.
 */
export default function BannersTable() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<BannerStatusFilter>("all");
  const [placementFilter, setPlacementFilter] =
    useState<BannerPlacementFilter>("all");
  const [deleteTarget, setDeleteTarget] = useState<AdminBanner | null>(null);
  const [actionError, setActionError] = useState("");

  const {
    data: banners = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useAdminBanners();

  const updateMutation = useUpdateAdminBanner();
  const deleteMutation = useDeleteAdminBanner();

  /**
   * Applies client-side filters and sorts banners by display order.
   */
  const filteredBanners = useMemo(() => {
    const query = search.trim().toLowerCase();

    return banners
      .filter((banner) => {
        const matchesSearch =
          !query ||
          banner.title.toLowerCase().includes(query) ||
          (banner.description?.toLowerCase().includes(query) ?? false);

        const matchesStatus =
          statusFilter === "all" || banner.status === statusFilter;

        const matchesPlacement =
          placementFilter === "all" || banner.placement === placementFilter;

        return matchesSearch && matchesStatus && matchesPlacement;
      })
      .sort((first, second) => first.sortOrder - second.sortOrder);
  }, [banners, search, statusFilter, placementFilter]);

  /** Calculates the number of banners currently marked as active. */
  const activeCount = banners.filter(
    (banner) => banner.status === "active",
  ).length;

  /** Calculates the number of banners scheduled for a future period. */
  const scheduledCount = banners.filter(
    (banner) => banner.status === "scheduled",
  ).length;

  /**
   * Updates the publication flag of a banner through the API.
   *
   * @param id - Identifier of the banner to update.
   */
  const handleToggleStatus = async (id: number) => {
    const banner = banners.find((item) => item.id === id);

    if (!banner || updateMutation.isPending) return;

    setActionError("");

    try {
      await updateMutation.mutateAsync({
        id,
        payload: { isActive: !banner.isActive },
      });
    } catch (mutationError) {
      setActionError(
        mutationError instanceof Error
          ? mutationError.message
          : "تغییر وضعیت بنر انجام نشد.",
      );
    }
  };

  /**
   * Opens the deletion confirmation dialog for the selected banner.
   *
   * @param banner - Banner selected for deletion.
   */
  const handleDeleteRequest = (banner: AdminBanner) => {
    setActionError("");
    setDeleteTarget(banner);
  };

  /**
   * Deletes the selected banner through the API.
   */
  const handleDeleteConfirm = async () => {
    if (!deleteTarget || deleteMutation.isPending) return;

    setActionError("");

    try {
      await deleteMutation.mutateAsync(deleteTarget.id);
      setDeleteTarget(null);
    } catch (mutationError) {
      setActionError(
        mutationError instanceof Error
          ? mutationError.message
          : "حذف بنر انجام نشد.",
      );
    }
  };

  /** Closes the deletion dialog without modifying server data. */
  const handleDeleteCancel = () => {
    if (deleteMutation.isPending) return;
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Page heading and create action */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            بنرهای سایت
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            تصاویر تبلیغاتی و بنرهای بخش‌های مختلف سایت را مدیریت کنید.
          </p>
        </div>

        <Link
          href="/admin/banners/new"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1b5547]"
        >
          <Plus size={18} />
          بنر جدید
        </Link>
      </div>

      {/* API action feedback */}
      {actionError && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {actionError}
        </div>
      )}

      {/* Banner statistics */}
      <BannerStats
        total={banners.length}
        active={activeCount}
        scheduled={scheduledCount}
      />

      {/* Search and filters */}
      <BannerFilters
        search={search}
        statusFilter={statusFilter}
        placementFilter={placementFilter}
        onSearchChange={setSearch}
        onStatusChange={setStatusFilter}
        onPlacementChange={setPlacementFilter}
      />

      {/* Loading state */}
      {isLoading && (
        <div
          role="status"
          className="rounded-2xl border border-[#eae9e3] bg-white px-5 py-12 text-center text-sm text-gray-500"
        >
          در حال دریافت بنرها...
        </div>
      )}

      {/* Query error state */}
      {isError && (
        <div
          role="alert"
          className="rounded-2xl border border-red-200 bg-white px-5 py-8 text-center"
        >
          <p className="text-sm text-red-600">
            {error instanceof Error
              ? error.message
              : "دریافت فهرست بنرها با خطا مواجه شد."}
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 rounded-xl bg-[#123f35] px-4 py-2.5 text-sm text-white hover:bg-[#1b5547]"
          >
            تلاش مجدد
          </button>
        </div>
      )}

      {/* Responsive banner lists */}
      {!isLoading && !isError && (
        <>
          <BannersDesktopTable
            banners={filteredBanners}
            onToggleStatus={handleToggleStatus}
            onDelete={handleDeleteRequest}
          />

          <BannersMobileList
            banners={filteredBanners}
            onToggleStatus={handleToggleStatus}
            onDelete={handleDeleteRequest}
          />
        </>
      )}

      {/* Delete confirmation */}
      <BannerDeleteDialog
        banner={deleteTarget}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
