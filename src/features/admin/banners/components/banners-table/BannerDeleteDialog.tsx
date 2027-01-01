import { X } from "lucide-react";
import type { BannerDeleteDialogProps } from "./banners-table.types";

/**
 * Displays a confirmation dialog before deleting a banner.
 *
 * @param props - Selected banner and dialog action callbacks.
 * @returns The confirmation dialog or null when no banner is selected.
 */
export default function BannerDeleteDialog({
  banner,
  onClose,
  onConfirm,
}: BannerDeleteDialogProps) {
  if (!banner) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="banner-delete-title"
        className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl"
      >
        <div className="flex items-center justify-between">
          <h3 id="banner-delete-title" className="font-bold text-gray-800">
            حذف بنر
          </h3>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پنجره"
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mt-4 text-sm leading-7 text-gray-500">
          آیا از حذف بنر «{banner.title}» اطمینان دارید؟
        </p>

        <div className="mt-6 flex gap-2">
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-medium text-white hover:bg-red-700"
          >
            حذف بنر
          </button>

          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-[#eae9e3] px-4 py-3 text-sm text-gray-600 hover:bg-gray-50"
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}
