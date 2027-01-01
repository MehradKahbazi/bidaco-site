"use client";

import { Image as ImageIcon, LoaderCircle, Upload } from "lucide-react";
import Image from "next/image";

export type BannerImageTarget = "desktop" | "mobile";

type BannerImagesSectionProps = {
  desktopImage: string;
  mobileImage: string;
  desktopMediaId: number | null;
  mobileMediaId: number | null;
  uploadingTarget: BannerImageTarget | null;
  onUpload: (target: BannerImageTarget, file: File) => Promise<void>;
};

/**
 * Renders separate media upload controls for desktop and mobile banners.
 *
 * Each selected image is uploaded to the media service and associated with
 * its returned media identifier, which is required by the banner API.
 *
 * @param props - Current media assignments and upload handler.
 * @returns The banner media selection section.
 */
export default function BannerImagesSection({
  desktopImage,
  mobileImage,
  desktopMediaId,
  mobileMediaId,
  uploadingTarget,
  onUpload,
}: BannerImagesSectionProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <div className="flex items-center gap-2">
        <ImageIcon size={19} className="text-[#78936e]" />
        <h2 className="font-semibold text-gray-800">تصاویر بنر</h2>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        <BannerImageUpload
          label="تصویر دسکتاپ"
          image={desktopImage}
          mediaId={desktopMediaId}
          target="desktop"
          uploading={uploadingTarget === "desktop"}
          disabled={uploadingTarget !== null}
          onUpload={onUpload}
        />

        <BannerImageUpload
          label="تصویر موبایل"
          image={mobileImage}
          mediaId={mobileMediaId}
          target="mobile"
          uploading={uploadingTarget === "mobile"}
          disabled={uploadingTarget !== null}
          onUpload={onUpload}
        />
      </div>

      <p className="mt-4 rounded-xl bg-[#f8f8f5] p-3 text-xs leading-6 text-gray-500">
        تصاویر دسکتاپ و موبایل به‌صورت جداگانه در کتابخانه رسانه آپلود می‌شوند.
        برای ذخیره بنر، هر دو تصویر باید انتخاب شده باشند.
      </p>
    </section>
  );
}

type BannerImageUploadProps = {
  label: string;
  image: string;
  mediaId: number | null;
  target: BannerImageTarget;
  uploading: boolean;
  disabled: boolean;
  onUpload: (target: BannerImageTarget, file: File) => Promise<void>;
};

/**
 * Displays one banner image, its upload state, and its media selection action.
 *
 * @param props - Image information and upload controls.
 * @returns A single responsive image upload field.
 */
function BannerImageUpload({
  label,
  image,
  mediaId,
  target,
  uploading,
  disabled,
  onUpload,
}: BannerImageUploadProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="text-sm font-medium text-gray-700">{label}</span>

        {mediaId !== null && (
          <span className="text-xs text-[#456b3d]">شناسه رسانه: {mediaId}</span>
        )}
      </div>

      <div className="relative aspect-[16/7] overflow-hidden rounded-xl bg-[#f8f8f5]">
        {image ? (
          <Image
            src={image}
            alt={label}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            unoptimized
            className="object-cover"
          />
        ) : (
          <div className="flex h-full flex-col items-center justify-center gap-2 text-gray-300">
            <ImageIcon size={30} />
            <span className="text-xs">تصویری انتخاب نشده است</span>
          </div>
        )}

        {uploading && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white">
            <LoaderCircle size={26} className="animate-spin" />
          </div>
        )}
      </div>

      <label
        className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#dce8d6] px-3 py-3 text-sm font-medium text-[#315b3d] transition hover:bg-[#edf4e9] ${
          disabled ? "cursor-not-allowed opacity-60" : ""
        }`}
      >
        {uploading ? (
          <LoaderCircle size={16} className="animate-spin" />
        ) : (
          <Upload size={16} />
        )}

        {uploading
          ? "در حال آپلود..."
          : mediaId !== null
            ? "جایگزینی تصویر"
            : "انتخاب و آپلود تصویر"}

        <input
          type="file"
          accept="image/jpeg,image/png,image/webp,image/gif"
          className="hidden"
          disabled={disabled}
          onChange={(event) => {
            const file = event.target.files?.[0];

            if (file) {
              void onUpload(target, file);
            }

            event.currentTarget.value = "";
          }}
        />
      </label>
    </div>
  );
}
