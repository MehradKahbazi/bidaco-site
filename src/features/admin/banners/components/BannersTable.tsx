"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";

import type { AdminBanner } from "../types/banner.types";
import { mockBanners } from "../data/banners.mock";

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
 * Manages banner listing state, filtering, statistics, and local actions.
 *
 * Presentation is delegated to smaller components so the list can later
 * be connected to the administrative banner API without changing its layout.
 *
 * @returns The administrative banner management interface.
 */
export default function BannersTable() {
  const [banners, setBanners] = useState<AdminBanner[]>(mockBanners);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<BannerStatusFilter>("all");
  const [placementFilter, setPlacementFilter] =
    useState<BannerPlacementFilter>("all");
  const [deleteTarget, setDeleteTarget] = useState<AdminBanner | null>(null);

  /**
   * Applies the selected filters and sorts matching banners by display order.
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
   * Toggles the local publication state of a banner.
   *
   * @param id - Identifier of the banner to update.
   */
  const handleToggleStatus = (id: number) => {
    setBanners((current) =>
      current.map((banner) => {
        if (banner.id !== id) return banner;

        const isActive = !banner.isActive;

        return {
          ...banner,
          isActive,
          status: isActive ? "active" : "inactive",
        };
      }),
    );
  };

  /**
   * Opens the deletion confirmation dialog for the selected banner.
   *
   * @param banner - Banner selected for deletion.
   */
  const handleDeleteRequest = (banner: AdminBanner) => {
    setDeleteTarget(banner);
  };

  /**
   * Removes the confirmed banner from the local mock collection.
   */
  const handleDeleteConfirm = () => {
    if (!deleteTarget) return;

    setBanners((current) =>
      current.filter((banner) => banner.id !== deleteTarget.id),
    );

    setDeleteTarget(null);
  };

  /** Closes the deletion dialog without modifying the banner collection. */
  const handleDeleteCancel = () => {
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

      {/* Responsive banner lists */}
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

      {/* Delete confirmation */}
      <BannerDeleteDialog
        banner={deleteTarget}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
}
