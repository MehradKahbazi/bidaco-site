import Image from "next/image";
import { Package } from "lucide-react";

/**
 * Properties accepted by the product thumbnail.
 */
type ProductThumbnailProps = {
  path?: string | null;
  alt: string;
};

/**
 * Resolves a stored media path to a same-origin image URL.
 *
 * @param path - Relative media path or absolute image URL.
 * @returns Resolved image URL or null when unavailable.
 */
function resolveImageSource(path?: string | null): string | null {
  if (!path) {
    return null;
  }

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const normalizedPath = path.replace(/^\/+/, "");

  if (!normalizedPath.startsWith("media/")) {
    return null;
  }

  const encodedPath = normalizedPath
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");

  return `/api/media/${encodedPath}`;
}

/**
 * Renders the primary product image or a placeholder icon.
 *
 * @param props - Product image path and accessible alternative text.
 * @returns Product thumbnail.
 */
export default function ProductThumbnail({ path, alt }: ProductThumbnailProps) {
  const imageSource = resolveImageSource(path);

  return (
    <div className="relative grid size-12 shrink-0 place-items-center overflow-hidden rounded-xl bg-[#f3f5f0]">
      {imageSource ? (
        <Image
          src={imageSource}
          alt={alt}
          fill
          unoptimized
          sizes="48px"
          className="object-cover"
        />
      ) : (
        <Package size={21} className="text-[#78936e]" />
      )}
    </div>
  );
}
