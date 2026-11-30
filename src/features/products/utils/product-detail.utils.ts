import type { StorefrontProductDetail } from "../types/product-detail.types";
import { getProductImageUrl } from "./product-image";

/**
 * Prepares product image URLs for the detail gallery.
 *
 * @param product - Complete product detail returned by the API.
 * @returns Absolute image URLs with a local fallback when necessary.
 */
export function prepareProductImages(
  product: StorefrontProductDetail,
): string[] {
  const sourceImages =
    product.images.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : [];

  const imageUrls = sourceImages
    .map((image) => getProductImageUrl(image.path))
    .filter(Boolean);

  return imageUrls.length > 0 ? imageUrls : ["/images/product-copy.jpg"];
}

/**
 * Converts API product specifications into the presentation format.
 *
 * @param product - Complete product detail returned by the API.
 * @returns Specification labels and formatted values.
 */
export function prepareProductSpecifications(
  product: StorefrontProductDetail,
): { label: string; value: string }[] {
  return product.specifications.map((specification) => ({
    label: specification.name,
    value: [specification.value, specification.unit]
      .filter((value) => value !== null && value !== undefined && value !== "")
      .join(" "),
  }));
}
