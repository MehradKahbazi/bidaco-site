"use client";

import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";

/**
 * Defines the source of a banner thumbnail.
 */
type BannerThumbnailProps = {
  src: string;
};

/**
 * Displays a compact banner thumbnail in desktop and mobile listings.
 */
export default function BannerThumbnail({ src }: BannerThumbnailProps) {
  return (
    <div className="relative flex h-16 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#edf4e9]">
      {src.trim() ? (
        <Image
          src={src.trim()}
          alt="تصویر بنر"
          fill
          sizes="96px"
          unoptimized
          className="object-cover"
        />
      ) : (
        <ImageIcon size={22} className="text-[#78936e]" />
      )}
    </div>
  );
}
