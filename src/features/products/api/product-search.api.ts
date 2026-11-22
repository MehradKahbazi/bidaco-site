import "server-only";

import type { StorefrontProduct } from "../types/product.types";

/**
 * Supported sorting options for public product search.
 */
export type ProductSearchSort =
  | "newest"
  | "popular"
  | "rating"
  | "price-asc"
  | "price-desc";

/**
 * Query parameters supported by the public product search endpoint.
 */
export interface ProductSearchParams {
  /** Search phrase matched against product name and descriptions. */
  q: string;

  /** Requested result page. */
  page?: number;

  /** Maximum number of products per page. */
  limit?: number;

  /** Sort order applied by the backend. */
  sort?: ProductSearchSort;

  /** Minimum product price. */
  minPrice?: number;

  /** Maximum product price. */
  maxPrice?: number;

  /** Whether only products with available stock should be returned. */
  inStock?: boolean;
}

/**
 * Pagination metadata returned by the products API.
 */
export interface ProductSearchMeta {
  /** Current result page. */
  page: number;

  /** Maximum number of items per page. */
  limit: number;

  /** Total number of matching products. */
  total: number;

  /** Total number of available result pages. */
  totalPages: number;
}

/**
 * Result returned by the public product search endpoint.
 */
export interface ProductSearchResult {
  /** Products matching the requested search and filter parameters. */
  items: StorefrontProduct[];

  /** Pagination information for the matching products. */
  meta: ProductSearchMeta;
}

/**
 * Standard successful response envelope returned by NestJS.
 */
interface ProductSearchApiEnvelope {
  /** Indicates whether the API request succeeded. */
  success: boolean;

  /** Product collection returned by the endpoint. */
  data: StorefrontProduct[];

  /** Pagination metadata. */
  meta: ProductSearchMeta | null;
}

/**
 * Error response shape returned by the backend.
 */
interface ProductSearchErrorEnvelope {
  /** Optional error indicator. */
  success?: false;

  /** Backend error details. */
  error?: {
    /** Human-readable error message. */
    message?: string | string[];
  };
}

/**
 * Error thrown when a product search request fails.
 */
export class ProductSearchApiError extends Error {
  /**
   * Creates a product search API error.
   *
   * @param message Human-readable error message.
   * @param status HTTP response status.
   */
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ProductSearchApiError";
  }
}

/**
 * Backend API base URL.
 */
const API_BASE_URL = process.env.API_BASE_URL;

/**
 * Converts search parameters into a URL query string.
 *
 * Undefined values and empty optional values are omitted.
 *
 * @param params Product search parameters.
 * @returns Encoded URL query string.
 */
function buildSearchQuery(params: ProductSearchParams): string {
  const searchParams = new URLSearchParams();

  searchParams.set("q", params.q.trim());
  searchParams.set("page", String(params.page ?? 1));
  searchParams.set("limit", String(params.limit ?? 20));
  searchParams.set("sort", params.sort ?? "newest");

  if (params.minPrice !== undefined) {
    searchParams.set("minPrice", String(params.minPrice));
  }

  if (params.maxPrice !== undefined) {
    searchParams.set("maxPrice", String(params.maxPrice));
  }

  if (params.inStock !== undefined) {
    searchParams.set("inStock", String(params.inStock));
  }

  return searchParams.toString();
}

/**
 * Searches active products through the public NestJS API.
 *
 * The backend performs searching, filtering, sorting and pagination.
 * No client-side filtering or sorting is applied to the returned items.
 *
 * @param params Search phrase and optional listing parameters.
 * @returns Matching products and pagination metadata.
 * @throws ProductSearchApiError when the request or response is invalid.
 */
export async function searchProducts(
  params: ProductSearchParams,
): Promise<ProductSearchResult> {
  if (!API_BASE_URL) {
    throw new Error("API_BASE_URL is not configured");
  }

  const normalizedQuery = params.q.trim();

  if (!normalizedQuery) {
    return {
      items: [],
      meta: {
        page: params.page ?? 1,
        limit: params.limit ?? 20,
        total: 0,
        totalPages: 0,
      },
    };
  }

  const queryString = buildSearchQuery({
    ...params,
    q: normalizedQuery,
  });

  let response: Response;

  try {
    response = await fetch(`${API_BASE_URL}/products?${queryString}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      cache: "no-store",
    });
  } catch {
    throw new ProductSearchApiError("ارتباط با سرور برقرار نشد", 503);
  }

  const result = (await response.json().catch(() => null)) as
    | ProductSearchApiEnvelope
    | ProductSearchErrorEnvelope
    | null;

  if (!response.ok) {
    const errorMessage =
      result && "error" in result ? result.error?.message : undefined;

    const message = Array.isArray(errorMessage)
      ? errorMessage.join("، ")
      : (errorMessage ?? "خطا در جست‌وجوی محصولات");

    throw new ProductSearchApiError(message, response.status);
  }

  if (
    !result ||
    !("data" in result) ||
    result.success !== true ||
    !Array.isArray(result.data) ||
    !result.meta
  ) {
    throw new ProductSearchApiError("پاسخ دریافتی از سرور معتبر نیست", 502);
  }

  return {
    items: result.data,
    meta: result.meta,
  };
}
