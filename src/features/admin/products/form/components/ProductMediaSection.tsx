import { ImagePlus, LoaderCircle, Trash2, Upload } from "lucide-react";

import { useAdminPermission } from "@/features/admin/contexts/AdminPermissionsContext";

import type { MediaFormValue } from "../types/product-form.types";

type ProductMediaSectionProps = {
  media: MediaFormValue[];
  uploading: boolean;
  uploadMedia: (file: File) => Promise<void>;
  removeMedia: (mediaId: number) => void;
  setPrimaryMedia: (mediaId: number) => void;
  updateMediaAlt: (mediaId: number, alt: string) => void;
};

/**
 * Renders product media uploads and image assignment controls.
 *
 * Uploading new files requires media.create permission.
 * Updating image assignments remains protected by product permissions.
 *
 * @param props - Media collection and media management handlers.
 * @returns Product media section.
 */
export default function ProductMediaSection({
  media,
  uploading,
  uploadMedia,
  removeMedia,
  setPrimaryMedia,
  updateMediaAlt,
}: ProductMediaSectionProps) {
  const canUploadMedia = useAdminPermission("media.create");

  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-bold text-gray-800">تصاویر محصول</h2>
          <p className="mt-1 text-xs text-gray-400">
            تصویر اصلی محصول را مشخص کن.
          </p>
        </div>

        {canUploadMedia && (
          <label
            className={`inline-flex items-center gap-2 rounded-lg border border-[#dce8d6] px-3 py-2 text-xs font-medium text-[#315b3d] ${
              uploading
                ? "cursor-not-allowed opacity-60"
                : "cursor-pointer hover:bg-[#edf4e9]"
            }`}
          >
            {uploading ? (
              <LoaderCircle size={15} className="animate-spin" />
            ) : (
              <Upload size={15} />
            )}
            آپلود تصویر
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              disabled={uploading}
              onChange={(event) => {
                const file = event.target.files?.[0];

                if (file) {
                  void uploadMedia(file);
                }

                event.currentTarget.value = "";
              }}
            />
          </label>
        )}
      </div>

      {media.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#d9d8d0] px-4 py-10 text-center text-gray-400">
          <ImagePlus size={30} />
          <p className="mt-3 text-sm">هنوز تصویری اضافه نشده است.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {media.map((item) => (
            <div
              key={item.mediaId}
              className="overflow-hidden rounded-xl border border-[#eae9e3]"
            >
              <div className="aspect-square bg-[#f7f7f3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.path}
                  alt={item.alt}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="space-y-2 p-3">
                <input
                  value={item.alt}
                  onChange={(event) =>
                    updateMediaAlt(item.mediaId, event.target.value)
                  }
                  placeholder="متن جایگزین تصویر"
                  className="w-full rounded-lg border border-[#eae9e3] px-2 py-2 text-xs outline-none focus:border-[#78936e]"
                />

                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setPrimaryMedia(item.mediaId)}
                    className={`text-xs ${
                      item.isPrimary
                        ? "font-semibold text-[#315b3d]"
                        : "text-gray-500"
                    }`}
                  >
                    {item.isPrimary ? "تصویر اصلی" : "انتخاب به‌عنوان اصلی"}
                  </button>

                  <button
                    type="button"
                    onClick={() => removeMedia(item.mediaId)}
                    aria-label="حذف تصویر از محصول"
                    className="text-red-500"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
