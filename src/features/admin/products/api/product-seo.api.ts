import { clientApi } from "@/lib/api/client";

import type { AdminProductsApiResponse } from "../types/product.types";

/**
 * SEO metadata associated with a product.
 *
 * Nullable fields can be explicitly cleared by sending null.
 * Omitted fields remain unchanged when updating.
 */
export interface ProductSeoMetadata {
  entityType: string;
  entityId: number;

  metaTitle: string | null;
  metaDescription: string | null;
  canonicalUrl: string | null;

  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;

  twitterTitle: string | null;
  twitterDescription: string | null;
  twitterImage: string | null;

  index: boolean;
  follow: boolean;

  structuredDataOverride: Record<string, unknown> | null;
}

/**
 * Partial SEO update payload.
 *
 * Omitted properties remain unchanged.
 * Nullable properties can be set to null to clear custom values.
 */
export type UpdateProductSeoPayload = Partial<
  Omit<ProductSeoMetadata, "entityType" | "entityId">
>;

/**
 * Retrieves SEO metadata for a product.
 *
 * Products without custom metadata receive virtual default values
 * from the backend without creating a database record.
 *
 * @param productId - Product identifier.
 * @returns Product SEO metadata.
 */
export async function getProductSeo(
  productId: number,
): Promise<ProductSeoMetadata> {
  const response = await clientApi<
    AdminProductsApiResponse<ProductSeoMetadata>
  >(`/admin/seo/products/${productId}`);

  return response.data;
}

/**
 * Creates or partially updates SEO metadata for a product.
 *
 * Only explicitly provided properties are modified.
 *
 * @param productId - Product identifier.
 * @param payload - SEO fields to create or update.
 * @returns Persisted product SEO metadata.
 */
export async function updateProductSeo(
  productId: number,
  payload: UpdateProductSeoPayload,
): Promise<ProductSeoMetadata> {
  const response = await clientApi<
    AdminProductsApiResponse<ProductSeoMetadata>
  >(`/admin/seo/products/${productId}`, {
    method: "PATCH",
    body: JSON.stringify(payload),
  });

  return response.data;
}
