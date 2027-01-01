import { Image as ImageIcon } from "lucide-react";

/**
 * Displays an empty state when no banners match the current filters.
 *
 * @returns The banner list empty state.
 */
export default function BannerEmptyState() {
  return (
    <div className="px-4 py-12 text-center">
      <ImageIcon className="mx-auto text-gray-300" size={30} />
      <p className="mt-3 text-sm text-gray-500">بنری با این مشخصات پیدا نشد.</p>
    </div>
  );
}
