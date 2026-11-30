import "server-only";

import { getPublicMediaUrl } from "@/lib/media/media-url";

import type { StorefrontProduct } from "@/features/products/types/product.types";
import type { CategoryPageProduct } from "../types/category-page.types";

/**
 * Resolves the primary image URL of a product returned by the API.
 *
 * @param product - Product returned by the public API.
 * @returns Product with its resolved primary image URL.
 */
export function prepareCategoryProduct(
  product: StorefrontProduct,
): CategoryPageProduct {
  return {
    ...product,
    imageUrl: product.image ? getPublicMediaUrl(product.image.path) : null,
  };
}
