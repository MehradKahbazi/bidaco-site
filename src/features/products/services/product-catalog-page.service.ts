import { getProducts } from "../api/products.api";

import type { ProductListQuery, ProductSortOrder } from "../api/products.api";

import type { StorefrontProduct } from "../types/product.types";

/**
 * Query parameters accepted by the product catalog route.
 */
export interface ProductCatalogPageParams {
  page?: string;
  q?: string;
  sort?: string;
  minPrice?: string;
  maxPrice?: string;
  inStock?: string;
}

/**
 * Normalized data required to render the product catalog page.
 */
export interface ProductCatalogPageData {
  query: string;
  sort: ProductSortOrder;
  currentPage: number;
  minPrice?: number;
  maxPrice?: number;
  inStock: boolean;
  products: StorefrontProduct[];
  total: number;
  totalPages: number;
  hasError: boolean;
  invalidPriceRange: boolean;
}

const PAGE_SIZE = 12;

const SORT_OPTIONS: ProductSortOrder[] = [
  "newest",
  "popular",
  "rating",
  "price-asc",
  "price-desc",
];

/**
 * Normalizes a page query parameter.
 *
 * @param value - Raw page value from the URL.
 * @returns A positive integer page number, defaulting to one.
 */
function normalizePage(value?: string): number {
  const page = Number(value);

  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

/**
 * Normalizes a price query parameter.
 *
 * @param value - Raw price value from the URL.
 * @returns A non-negative integer price or undefined when invalid.
 */
function normalizePrice(value?: string): number | undefined {
  if (!value?.trim()) {
    return undefined;
  }

  const price = Number(value);

  return Number.isSafeInteger(price) && price >= 0 ? price : undefined;
}

/**
 * Normalizes a product sorting query parameter.
 *
 * @param value - Raw sorting value from the URL.
 * @returns A supported product sorting option.
 */
function normalizeSort(value?: string): ProductSortOrder {
  return SORT_OPTIONS.includes(value as ProductSortOrder)
    ? (value as ProductSortOrder)
    : "popular";
}

/**
 * Fetches and prepares the public product catalog page.
 *
 * @param params - Query parameters received from the URL.
 * @returns Normalized product catalog data.
 */
export async function getProductCatalogPageData(
  params: ProductCatalogPageParams,
): Promise<ProductCatalogPageData> {
  const query = params.q?.trim() ?? "";
  const sort = normalizeSort(params.sort);
  const currentPage = normalizePage(params.page);
  const minPrice = normalizePrice(params.minPrice);
  const maxPrice = normalizePrice(params.maxPrice);
  const inStock = params.inStock === "true";

  const pageData: ProductCatalogPageData = {
    query,
    sort,
    currentPage,
    minPrice,
    maxPrice,
    inStock,
    products: [],
    total: 0,
    totalPages: 0,
    hasError: false,
    invalidPriceRange:
      minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice,
  };

  if (pageData.invalidPriceRange) {
    return pageData;
  }

  const filters: ProductListQuery = {
    page: currentPage,
    limit: PAGE_SIZE,
    sort,
    inStock,
    ...(query ? { q: query } : {}),
    ...(minPrice !== undefined ? { minPrice } : {}),
    ...(maxPrice !== undefined ? { maxPrice } : {}),
  };

  try {
    const result = await getProducts(filters);

    return {
      ...pageData,
      products: result.items,
      total: result.meta.total,
      totalPages: result.meta.totalPages,
      currentPage: result.meta.page,
    };
  } catch (error) {
    console.error(
      "[ProductCatalogPageService] Failed to fetch products:",
      error,
    );

    return {
      ...pageData,
      hasError: true,
    };
  }
}
