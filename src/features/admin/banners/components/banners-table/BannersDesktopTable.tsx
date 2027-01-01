import BannerActions from "./BannerActions";
import BannerEmptyState from "./BannerEmptyState";
import BannerStatus from "./BannerStatus";
import BannerThumbnail from "./BannerThumbnail";
import { PLACEMENT_LABELS } from "./banners-table.constants";
import type { BannersDesktopTableProps } from "./banners-table.types";

/**
 * Renders the desktop table and its banner management actions.
 *
 * @param props - Filtered banners and action callbacks.
 * @returns The desktop banner table.
 */
export default function BannersDesktopTable({
  banners,
  onToggleStatus,
  onDelete,
}: BannersDesktopTableProps) {
  return (
    <div className="hidden overflow-hidden rounded-2xl border border-[#eae9e3] bg-white md:block">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-right">
          <thead className="bg-[#f8f8f5] text-xs text-gray-500">
            <tr>
              <th className="px-5 py-4 font-medium">بنر</th>
              <th className="px-5 py-4 font-medium">جایگاه</th>
              <th className="px-5 py-4 font-medium">ترتیب</th>
              <th className="px-5 py-4 font-medium">بازه نمایش</th>
              <th className="px-5 py-4 font-medium">وضعیت</th>
              <th className="px-5 py-4 font-medium">عملیات</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#f0efe9]">
            {banners.map((banner) => (
              <tr key={banner.id} className="transition hover:bg-[#fcfcfa]">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <BannerThumbnail
                      key={banner.desktopImage}
                      src={banner.desktopImage}
                      alt={banner.title}
                    />

                    <div className="min-w-0">
                      <p className="font-medium text-gray-800">
                        {banner.title}
                      </p>

                      <p className="mt-1 max-w-xs truncate text-xs text-gray-400">
                        {banner.description}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {PLACEMENT_LABELS[banner.placement]}
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {banner.sortOrder.toLocaleString("fa-IR")}
                </td>

                <td className="px-5 py-4 text-xs text-gray-500" dir="ltr">
                  {banner.startsAt
                    ? new Date(banner.startsAt).toLocaleDateString("fa-IR")
                    : "بدون محدودیت"}{" "}
                  تا{" "}
                  {banner.endsAt
                    ? new Date(banner.endsAt).toLocaleDateString("fa-IR")
                    : "بدون محدودیت"}
                </td>

                <td className="px-5 py-4">
                  <BannerStatus status={banner.status} />
                </td>

                <td className="px-5 py-4">
                  <BannerActions
                    banner={banner}
                    onToggleStatus={onToggleStatus}
                    onDelete={onDelete}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {banners.length === 0 && <BannerEmptyState />}
    </div>
  );
}
