import "server-only";

import {
  ProductApiError,
  getProductApiErrorMessage,
  unwrapProductApiResponse,
} from "../types/product.types";

import type {
  ProductListResult,
  ProductPaginationMeta,
  StorefrontProduct,
} from "../types/product.types";

/**
 * Query options supported by the current public products API.
 *
 * The backend currently supports pagination and the in-stock filter only.
 */
export interface ProductListQuery {
  /** One-based page number. */
  page?: number;

  /** Number of products per page (maximum 100). */
  limit?: number;

  /** Restrict results to products with available inventory. */
  inStock?: boolean;
}

/** Backend origin used by server-side storefront requests. */
const API_BASE_URL = process.env.API_BASE_URL;

/**
 * Sends a public GET request to the NestJS products API and validates its
 * standard response envelope.
 *
 * @typeParam T - Expected response payload type.
 * @param path - API path relative to the configured backend base URL.
 * @returns Parsed response data together with its pagination metadata.
 * @throws ProductApiError when the network request or API response fails.
 */
async function requestProductApi<T>(
  path: string,
): Promise<{ data: T; meta: ProductPaginationMeta | null }> {
  if (!API_BASE_URL) {
    throw new Error("API_BASE_URL is not configured");
  }

  let response: Response;

  try {
    response = await fetch(
      `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      },
    );
  } catch {
    throw new ProductApiError("ارتباط با سرور برقرار نشد", 503);
  }

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    const errorResult = result as {
      error?: { message?: string | string[] };
      message?: string | string[];
    } | null;

    const message = getProductApiErrorMessage(
      errorResult?.error?.message ?? errorResult?.message,
    );

    throw new ProductApiError(message, response.status);
  }

  const envelope = unwrapProductApiResponse<T>(result);

  return {
    data: envelope.data,
    meta: envelope.meta,
  };
}

/**
 * Serializes supported product listing options into a URL query string.
 *
 * Undefined options are omitted so backend defaults remain authoritative.
 *
 * @param query - Optional pagination and stock filters.
 * @returns Encoded query string, including the leading question mark when
 *          at least one option is provided.
 */
function buildProductQuery(query: ProductListQuery = {}): string {
  const params = new URLSearchParams();

  if (query.page !== undefined) {
    params.set("page", String(query.page));
  }

  if (query.limit !== undefined) {
    params.set("limit", String(query.limit));
  }

  if (query.inStock !== undefined) {
    params.set("inStock", String(query.inStock));
  }

  const serialized = params.toString();

  return serialized ? `?${serialized}` : "";
}

/**
 * Retrieves featured active products for the storefront home page.
 *
 * This function uses the backend's dedicated `/products/featured` endpoint;
 * it does not infer featured status from client-side mock data.
 *
 * @param query - Optional pagination and stock filters.
 * @returns Featured products and their pagination metadata.
 */
export async function getFeaturedProducts(
  query: ProductListQuery = {},
): Promise<ProductListResult> {
  const response = await requestProductApi<StorefrontProduct[]>(
    `/products/featured${buildProductQuery(query)}`,
  );

  if (!response.meta) {
    throw new ProductApiError(
      "اطلاعات صفحه‌بندی محصولات در پاسخ سرور موجود نیست",
      502,
    );
  }

  return {
    items: response.data,
    meta: response.meta,
  };
}

/**
 * Retrieves active products from the public product catalog.
 *
 * @param query - Optional pagination and stock filters.
 * @returns Products and their pagination metadata.
 */
export async function getProducts(
  query: ProductListQuery = {},
): Promise<ProductListResult> {
  const response = await requestProductApi<StorefrontProduct[]>(
    `/products${buildProductQuery(query)}`,
  );

  if (!response.meta) {
    throw new ProductApiError(
      "اطلاعات صفحه‌بندی محصولات در پاسخ سرور موجود نیست",
      502,
    );
  }

  return {
    items: response.data,
    meta: response.meta,
  };
}

/**
 * Retrieves active products assigned to an active category.
 *
 * @param slug - Category slug used by the backend relation query.
 * @param query - Optional pagination and stock filters.
 * @returns Products and their pagination metadata.
 */
export async function getProductsByCategory(
  slug: string,
  query: ProductListQuery = {},
): Promise<ProductListResult> {
  const response = await requestProductApi<StorefrontProduct[]>(
    `/products/category/${encodeURIComponent(slug)}${buildProductQuery(query)}`,
  );

  if (!response.meta) {
    throw new ProductApiError(
      "اطلاعات صفحه‌بندی محصولات در پاسخ سرور موجود نیست",
      502,
    );
  }

  return {
    items: response.data,
    meta: response.meta,
  };
}

/**
 * Retrieves one active product by its URL slug.
 *
 * @typeParam T - Expected complete public product response type.
 * @param slug - Product slug.
 * @returns The complete public product payload.
 */
export async function getProductBySlug<T>(slug: string): Promise<T> {
  const response = await requestProductApi<T>(
    `/products/${encodeURIComponent(slug)}`,
  );

  return response.data;
}
