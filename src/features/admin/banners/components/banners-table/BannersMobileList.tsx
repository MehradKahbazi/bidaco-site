import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";

import BannerStatus from "./BannerStatus";
import BannerThumbnail from "./BannerThumbnail";
import BannerEmptyState from "./BannerEmptyState";
import { PLACEMENT_LABELS } from "./banners-table.constants";
import type { BannersMobileListProps } from "./banners-table.types";

/**
 * Renders banner cards and their actions on small screens.
 *
 * @param props - Filtered banners and action callbacks.
 * @returns The mobile banner list.
 */
export default function BannersMobileList({
  banners,
  onToggleStatus,
  onDelete,
}: BannersMobileListProps) {
  return (
    <div className="space-y-3 md:hidden">
      {banners.map((banner) => (
        <div
          key={banner.id}
          className="rounded-2xl border border-[#eae9e3] bg-white p-4"
        >
          <div className="flex gap-3">
            <BannerThumbnail
              key={banner.desktopImage}
              src={banner.desktopImage}
              alt={banner.title}
            />

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-semibold text-gray-800">{banner.title}</h3>

                <BannerStatus status={banner.status} />
              </div>

              <p className="mt-1 text-xs text-gray-400">
                {PLACEMENT_LABELS[banner.placement]}
              </p>

              <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                {banner.description}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-[#f0efe9] pt-3">
            <span className="text-xs text-gray-500">
              ترتیب: {banner.sortOrder.toLocaleString("fa-IR")}
            </span>

            <div className="flex items-center gap-1">
              <Link
                href={`/admin/banners/${banner.id}`}
                title="ویرایش"
                className="rounded-lg p-2 text-gray-500 hover:bg-[#edf4e9]"
              >
                <Pencil size={17} />
              </Link>

              <button
                type="button"
                onClick={() => onToggleStatus(banner.id)}
                className="rounded-lg px-2 py-2 text-xs text-gray-500 hover:bg-[#edf4e9]"
              >
                {banner.status === "active" ? "غیرفعال" : "فعال"}
              </button>

              <button
                type="button"
                onClick={() => onDelete(banner)}
                title="حذف"
                className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 size={17} />
              </button>
            </div>
          </div>
        </div>
      ))}

      {banners.length === 0 && <BannerEmptyState />}
    </div>
  );
}
