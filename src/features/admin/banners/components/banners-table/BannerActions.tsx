import Link from "next/link";
import { ExternalLink, Pencil, Trash2 } from "lucide-react";
import type { BannerActionProps } from "./banners-table.types";

/**
 * Renders the available actions for an individual banner.
 *
 * @param props - Banner data and action callbacks.
 * @returns The banner action controls.
 */
export default function BannerActions({
  banner,
  onToggleStatus,
  onDelete,
}: BannerActionProps) {
  return (
    <div className="flex items-center gap-1">
      {banner.link && (
        <a
          href={banner.link}
          target="_blank"
          rel="noreferrer"
          title="مشاهده لینک مقصد"
          className="rounded-lg p-2 text-gray-500 hover:bg-[#edf4e9] hover:text-[#123f35]"
        >
          <ExternalLink size={17} />
        </a>
      )}

      <Link
        href={`/admin/banners/${banner.id}`}
        title="ویرایش"
        className="rounded-lg p-2 text-gray-500 hover:bg-[#edf4e9] hover:text-[#123f35]"
      >
        <Pencil size={17} />
      </Link>

      <button
        type="button"
        onClick={() => onToggleStatus(banner.id)}
        className="rounded-lg px-2 py-2 text-xs text-gray-500 hover:bg-[#edf4e9] hover:text-[#123f35]"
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
  );
}
