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

/** Supported sorting options for public product listings. */
export type ProductSortOrder =
  | "newest"
  | "popular"
  | "rating"
  | "price-asc"
  | "price-desc";

/** Query parameters supported by public product listing endpoints. */
export interface ProductListQuery {
  /** One-based page number. */
  page?: number;
  /** Number of products per page. */
  limit?: number;
  /** Restrict results to products with available inventory. */
  inStock?: boolean;
  /** Search phrase. */
  q?: string;
  /** Minimum product price. */
  minPrice?: number;
  /** Maximum product price. */
  maxPrice?: number;
  /** Product sorting order. */
  sort?: ProductSortOrder;
}

/** Backend origin used by server-side storefront requests. */
const API_BASE_URL = process.env.API_BASE_URL;

/**
 * Sends a public GET request to the NestJS products API.
 *
 * @typeParam T - Expected response payload type.
 * @param path - API path relative to the configured backend URL.
 * @returns Parsed response data and pagination metadata.
 * @throws ProductApiError when the request or response is invalid.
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
        headers: { Accept: "application/json" },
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
 * Serializes product listing options into a URL query string.
 *
 * @param query - Pagination, search, filtering and sorting options.
 * @returns Encoded query string.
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

  if (query.q?.trim()) {
    params.set("q", query.q.trim());
  }

  if (query.minPrice !== undefined) {
    params.set("minPrice", String(query.minPrice));
  }

  if (query.maxPrice !== undefined) {
    params.set("maxPrice", String(query.maxPrice));
  }

  if (query.sort !== undefined) {
    params.set("sort", query.sort);
  }

  const serialized = params.toString();

  return serialized ? `?${serialized}` : "";
}

/**
 * Converts a public listing response into the storefront result shape.
 *
 * @param response - Parsed API response.
 * @returns Products and pagination metadata.
 * @throws ProductApiError when pagination metadata is missing.
 */
function toProductListResult(response: {
  data: StorefrontProduct[];
  meta: ProductPaginationMeta | null;
}): ProductListResult {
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
 * Retrieves featured active products.
 *
 * @param query - Optional listing parameters.
 * @returns Featured products and pagination metadata.
 */
export async function getFeaturedProducts(
  query: ProductListQuery = {},
): Promise<ProductListResult> {
  const response = await requestProductApi<StorefrontProduct[]>(
    `/products/featured${buildProductQuery(query)}`,
  );

  return toProductListResult(response);
}

/**
 * Retrieves active products from the public catalog.
 *
 * @param query - Optional listing parameters.
 * @returns Products and pagination metadata.
 */
export async function getProducts(
  query: ProductListQuery = {},
): Promise<ProductListResult> {
  const response = await requestProductApi<StorefrontProduct[]>(
    `/products${buildProductQuery(query)}`,
  );

  return toProductListResult(response);
}

/**
 * Retrieves active products assigned to a category.
 *
 * @param slug - Category slug.
 * @param query - Optional pagination, filtering and sorting parameters.
 * @returns Matching products and pagination metadata.
 */
export async function getProductsByCategory(
  slug: string,
  query: ProductListQuery = {},
): Promise<ProductListResult> {
  const response = await requestProductApi<StorefrontProduct[]>(
    `/products/category/${encodeURIComponent(slug)}${buildProductQuery(query)}`,
  );

  return toProductListResult(response);
}

/**
 * Retrieves one active product by its URL slug.
 *
 * @typeParam T - Expected product response type.
 * @param slug - Product slug.
 * @returns The product payload.
 */
export async function getProductBySlug<T>(slug: string): Promise<T> {
  const response = await requestProductApi<T>(
    `/products/${encodeURIComponent(slug)}`,
  );

  return response.data;
}
