import "server-only";

import { searchProducts } from "../api/product-search.api";
import type { StorefrontProduct } from "../types/product.types";

import {
  normalizeProductSearchParams,
  PRODUCT_SEARCH_PAGE_SIZE,
  type ProductSearchPageParams,
} from "../utils/product-search.utils";

/**
 * Complete data required to render the storefront search page.
 */
export interface ProductSearchPageData {
  /** Normalized search phrase. */
  query: string;
  /** Active sorting option. */
  sort: ReturnType<typeof normalizeProductSearchParams>["sort"];
  /** Current page number. */
  currentPage: number;
  /** Minimum price filter. */
  minPrice?: number;
  /** Maximum price filter. */
  maxPrice?: number;
  /** Whether only available products should be returned. */
  inStock: boolean;
  /** Products returned by the backend. */
  products: StorefrontProduct[];
  /** Total number of matching products. */
  total: number;
  /** Total number of available pages. */
  totalPages: number;
  /** Whether the API request failed. */
  hasError: boolean;
}

/**
 * Fetches and prepares all data required by the search page.
 *
 * @param searchParams - Raw query parameters received from Next.js.
 * @returns Normalized search page data.
 */
export async function getProductSearchPageData(
  searchParams: ProductSearchPageParams,
): Promise<ProductSearchPageData> {
  const filters = normalizeProductSearchParams(searchParams);

  const pageData: ProductSearchPageData = {
    query: filters.query,
    sort: filters.sort,
    currentPage: filters.page,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    inStock: filters.inStock,
    products: [],
    total: 0,
    totalPages: 0,
    hasError: false,
  };

  if (!filters.query) {
    return pageData;
  }

  try {
    const result = await searchProducts({
      q: filters.query,
      page: filters.page,
      limit: PRODUCT_SEARCH_PAGE_SIZE,
      sort: filters.sort,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      inStock: filters.inStock,
    });

    return {
      ...pageData,
      products: result.items,
      total: result.meta.total,
      totalPages: result.meta.totalPages,
      currentPage: result.meta.page,
    };
  } catch (error) {
    console.error(
      "[ProductSearchPageService] Failed to fetch search results:",
      error,
    );

    return {
      ...pageData,
      hasError: true,
    };
  }
}
