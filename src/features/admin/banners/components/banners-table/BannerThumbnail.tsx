"use client";

import { useState } from "react";
import Image from "next/image";
import { Image as ImageIcon } from "lucide-react";
import type { BannerThumbnailProps } from "./banners-table.types";

/**
 * Displays a banner thumbnail with a fallback for unavailable images.
 *
 * @param src - Image URL or local public asset path.
 * @param alt - Accessible image description.
 * @returns The banner thumbnail or its fallback placeholder.
 */
export default function BannerThumbnail({
  src,
  alt = "",
}: BannerThumbnailProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="relative flex h-16 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#edf4e9]">
      {src && !hasError ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="96px"
          unoptimized
          onError={() => setHasError(true)}
          className="object-cover"
        />
      ) : (
        <ImageIcon size={22} className="text-[#78936e]" />
      )}
    </div>
  );
}
