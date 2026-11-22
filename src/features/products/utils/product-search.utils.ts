import type { ProductSearchSort } from "../api/product-search.api";

/**
 * Search parameters accepted by the storefront search page.
 */
export interface ProductSearchPageParams {
  q?: string;
  sort?: string;
  page?: string;
  minPrice?: string;
  maxPrice?: string;
  inStock?: string;
}

/**
 * Normalized filters used by the search page.
 */
export interface NormalizedProductSearchParams {
  query: string;
  sort: ProductSearchSort;
  page: number;
  minPrice?: number;
  maxPrice?: number;
  inStock: boolean;
}

/**
 * Parameters used to generate a search URL.
 */
export interface ProductSearchUrlOptions {
  query: string;
  sort: ProductSearchSort;
  page: number;
  minPrice?: number;
  maxPrice?: number;
  inStock?: boolean;
}

/** Supported product sorting options. */
export const PRODUCT_SEARCH_SORT_OPTIONS: ProductSearchSort[] = [
  "newest",
  "popular",
  "rating",
  "price-asc",
  "price-desc",
];

/** Number of products displayed on each search page. */
export const PRODUCT_SEARCH_PAGE_SIZE = 12;

/**
 * Validates and normalizes the requested sorting option.
 *
 * @param value - Sorting option received from the URL.
 * @returns A supported sorting option.
 */
export function normalizeProductSearchSort(value?: string): ProductSearchSort {
  return PRODUCT_SEARCH_SORT_OPTIONS.includes(value as ProductSearchSort)
    ? (value as ProductSearchSort)
    : "popular";
}

/**
 * Parses a positive integer from a URL parameter.
 *
 * @param value - Raw URL parameter.
 * @returns A positive integer or page one as fallback.
 */
export function normalizeProductSearchPage(value?: string): number {
  const page = Number(value);

  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

/**
 * Parses a non-negative price from a URL parameter.
 *
 * @param value - Raw URL parameter.
 * @returns A valid price or undefined when the value is invalid.
 */
export function normalizeProductSearchPrice(
  value?: string,
): number | undefined {
  if (!value?.trim()) {
    return undefined;
  }

  const price = Number(value);

  return Number.isSafeInteger(price) && price >= 0 ? price : undefined;
}

/**
 * Normalizes all incoming search page parameters.
 *
 * @param params - Raw parameters received from Next.js.
 * @returns Normalized search filters.
 */
export function normalizeProductSearchParams(
  params: ProductSearchPageParams,
): NormalizedProductSearchParams {
  return {
    query: params.q?.trim() ?? "",
    sort: normalizeProductSearchSort(params.sort),
    page: normalizeProductSearchPage(params.page),
    minPrice: normalizeProductSearchPrice(params.minPrice),
    maxPrice: normalizeProductSearchPrice(params.maxPrice),
    inStock: params.inStock === "true",
  };
}

/**
 * Builds a search URL while preserving the active filters.
 *
 * @param options - Search query, filters, sorting, and pagination.
 * @returns A URL for the requested search state.
 */
export function buildProductSearchUrl(
  options: ProductSearchUrlOptions,
): string {
  const params = new URLSearchParams({
    q: options.query,
    sort: options.sort,
    page: String(options.page),
  });

  if (options.minPrice !== undefined) {
    params.set("minPrice", String(options.minPrice));
  }

  if (options.maxPrice !== undefined) {
    params.set("maxPrice", String(options.maxPrice));
  }

  if (options.inStock) {
    params.set("inStock", "true");
  }

  return `/search?${params.toString()}`;
}
