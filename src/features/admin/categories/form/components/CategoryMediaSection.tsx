"use client";

import { ImagePlus, LoaderCircle, Upload } from "lucide-react";

import { useAdminPermission } from "@/features/admin/contexts/AdminPermissionsContext";

import type {
  CategoryFormValues,
  UpdateCategoryFormField,
} from "../types/category-form.types";

type CategoryMediaSectionProps = {
  values: CategoryFormValues;
  updateField: UpdateCategoryFormField;
  mediaBaseUrl: string;
  uploading: boolean;
  uploadMedia: (file: File) => Promise<void>;
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9]";

/**
 * Resolves a stored media path to its public image URL.
 *
 * @param path - Relative media path or absolute image URL.
 * @param mediaBaseUrl - Public backend static directory URL.
 * @returns Resolved image URL.
 */
function getCategoryImageUrl(path: string, mediaBaseUrl: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  if (path.startsWith("/") && !path.startsWith("/media/")) {
    return path;
  }

  if (!mediaBaseUrl) {
    return path;
  }

  const normalizedPath = path.replace(/^\/+/, "").replace(/^static\//, "");

  return new URL(normalizedPath, mediaBaseUrl).toString();
}

/**
 * Renders the category image URL field, upload control and preview.
 *
 * @param props - Category image value and upload handlers.
 * @returns Category media section.
 */
export default function CategoryMediaSection({
  values,
  updateField,
  mediaBaseUrl,
  uploading,
  uploadMedia,
}: CategoryMediaSectionProps) {
  const canUploadMedia = useAdminPermission("media.create");

  const imageUrl = values.image
    ? getCategoryImageUrl(values.image, mediaBaseUrl)
    : "";

  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-bold text-gray-800">تصویر دسته‌بندی</h2>

        {canUploadMedia && (
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#dce8d6] px-3 py-2 text-xs font-medium text-[#315b3d] transition hover:bg-[#edf4e9] has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-60">
            {uploading ? (
              <LoaderCircle size={15} className="animate-spin" />
            ) : (
              <Upload size={15} />
            )}

            {uploading ? "در حال آپلود..." : "آپلود تصویر"}

            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="hidden"
              disabled={uploading}
              onChange={(event) => {
                const file = event.currentTarget.files?.[0];

                if (file) {
                  void uploadMedia(file);
                }

                event.currentTarget.value = "";
              }}
            />
          </label>
        )}
      </div>

      <label
        htmlFor="image"
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        آدرس تصویر
      </label>

      <input
        id="image"
        dir="ltr"
        maxLength={500}
        value={values.image}
        onChange={(event) => updateField("image", event.target.value)}
        placeholder="media/example.webp"
        className={`${inputClass} text-left`}
      />

      {values.image ? (
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#eae9e3] p-3">
          <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f6f6f1]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageUrl}
              alt={values.title || "تصویر دسته‌بندی"}
              className="size-full object-cover"
            />
          </div>

          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-700">پیش‌نمایش تصویر</p>

            <p dir="ltr" className="mt-1 truncate text-xs text-gray-400">
              {values.image}
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-4 flex min-h-28 flex-col items-center justify-center rounded-xl border border-dashed border-[#d8ddd3] bg-[#fafbf8] text-gray-400">
          <ImagePlus size={26} />
          <span className="mt-2 text-xs">تصویری انتخاب نشده است</span>
        </div>
      )}

      <p className="mt-3 text-xs leading-6 text-gray-400">
        فرمت‌های مجاز: JPEG، PNG، WebP و GIF. حداکثر حجم: ۵ مگابایت.
      </p>
    </section>
  );
}
