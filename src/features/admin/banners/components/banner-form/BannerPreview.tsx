"use client";

import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";

/**
 * Defines the image preview information displayed in the banner form.
 */
type PreviewImageProps = {
  label: string;
  src: string;
  aspect: string;
};

/**
 * Displays desktop and mobile banner previews.
 */
type BannerPreviewProps = {
  desktopImage: string;
  mobileImage: string;
};

/**
 * Renders a responsive preview of the selected banner images.
 */
export default function BannerPreview({
  desktopImage,
  mobileImage,
}: BannerPreviewProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <h2 className="font-semibold text-gray-800">پیش‌نمایش تصاویر</h2>

      <div className="mt-4 space-y-4">
        <PreviewImage
          label="نمای دسکتاپ"
          src={desktopImage}
          aspect="aspect-[16/5]"
        />

        <PreviewImage
          label="نمای موبایل"
          src={mobileImage}
          aspect="aspect-[4/5]"
        />
      </div>
    </section>
  );
}

/**
 * Displays an individual banner image or its empty placeholder.
 */
function PreviewImage({ label, src, aspect }: PreviewImageProps) {
  return (
    <div>
      <p className="mb-2 text-xs text-gray-500">{label}</p>

      <div
        className={`relative overflow-hidden rounded-xl bg-[#f8f8f5] ${aspect}`}
      >
        {src.trim() ? (
          <Image
            src={src.trim()}
            alt={label}
            fill
            sizes="(max-width: 1280px) 100vw, 768px"
            unoptimized
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-300">
            <ImageIcon size={30} />
          </div>
        )}
      </div>
    </div>
  );
}
