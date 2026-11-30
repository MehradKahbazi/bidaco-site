import { getPublicMediaUrl } from "@/lib/media/media-url";

/**
 * Resolves a product image path to its public URL.
 *
 * This wrapper is kept for backward compatibility.
 * New modules should use getPublicMediaUrl directly.
 *
 * @param path - Relative media path or absolute image URL.
 * @returns Absolute public image URL, or an empty string.
 */
export function getProductImageUrl(path: string | null | undefined): string {
  return getPublicMediaUrl(path);
}
