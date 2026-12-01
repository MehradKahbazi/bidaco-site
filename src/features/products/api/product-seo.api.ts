import "server-only";

import {
  getProductApiErrorMessage,
  ProductApiError,
  unwrapProductApiResponse,
} from "../types/product.types";

/**
 * Public SEO metadata returned for an active product.
 */
export interface StorefrontProductSeo {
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

const API_BASE_URL = process.env.API_BASE_URL;

/**
 * Retrieves public SEO metadata for an active product.
 *
 * @param productId - Product identifier.
 * @returns Public product SEO metadata.
 * @throws ProductApiError when the request fails.
 */
export async function getProductSeo(
  productId: number,
): Promise<StorefrontProductSeo> {
  if (!API_BASE_URL) {
    throw new Error("API_BASE_URL is not configured");
  }

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/seo/products/${productId}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });
  } catch {
    throw new ProductApiError("ارتباط با سرور برقرار نشد", 503);
  }

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    const errorResult = result as {
      error?: { message?: string | string[] };
      message?: string | string[];
    } | null;

    throw new ProductApiError(
      getProductApiErrorMessage(
        errorResult?.error?.message ?? errorResult?.message,
      ),
      response.status,
    );
  }

  const envelope = unwrapProductApiResponse<StorefrontProductSeo>(
    result as Parameters<
      typeof unwrapProductApiResponse<StorefrontProductSeo>
    >[0],
  );

  return envelope.data;
}
