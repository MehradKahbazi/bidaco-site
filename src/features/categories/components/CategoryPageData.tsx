import { notFound } from "next/navigation";

import CategoryPageContent from "./CategoryPageContent";

import { getCategoryBySlug } from "../api/categories.api";
import { getProductsByCategory } from "@/features/products/api/products.api";

import type {
  CategoryPageProduct,
  CategoryPageProps,
  CategorySearchParams,
} from "../types/category-page.types";
import type { ProductSortOrder } from "@/features/products/api/products.api";

import { getPublicMediaUrl } from "@/lib/media/media-url";
import { prepareCategoryProduct } from "../utils/prepare-category-product";

/** Number of products displayed on each category page. */
const CATEGORY_PAGE_SIZE = 12;

/** Supported category sorting values. */
const SORT_OPTIONS: ProductSortOrder[] = [
  "newest",
  "popular",
  "rating",
  "price-asc",
  "price-desc",
];

/**
 * Parses a positive integer from a URL parameter.
 *
 * @param value - Raw query parameter.
 * @returns Valid positive integer or fallback value.
 */
function parsePage(value?: string): number {
  const page = Number(value);

  return Number.isSafeInteger(page) && page > 0 ? page : 1;
}

/**
 * Parses a non-negative price from a URL parameter.
 *
 * @param value - Raw query parameter.
 * @returns Valid price or undefined.
 */
function parsePrice(value?: string): number | undefined {
  if (!value?.trim()) {
    return undefined;
  }

  const price = Number(value);

  return Number.isFinite(price) && price >= 0 ? price : undefined;
}

/**
 * Normalizes category listing query parameters.
 *
 * @param params - Raw URL query parameters.
 * @returns Validated category listing filters.
 */
function normalizeFilters(params: CategorySearchParams) {
  const minPrice = parsePrice(params.minPrice);
  const maxPrice = parsePrice(params.maxPrice);

  const hasInvalidPriceRange =
    minPrice !== undefined && maxPrice !== undefined && minPrice > maxPrice;

  return {
    page: parsePage(params.page),
    minPrice: hasInvalidPriceRange ? undefined : minPrice,
    maxPrice: hasInvalidPriceRange ? undefined : maxPrice,
    inStock: params.inStock === "true",
    sort: SORT_OPTIONS.includes(params.sort as ProductSortOrder)
      ? (params.sort as ProductSortOrder)
      : "newest",
  };
}

/**
 * Fetches category details and its filtered product page.
 *
 * Category loading is kept separate from product loading so that
 * the category information remains available if product loading fails.
 *
 * @param props - Dynamic category route properties.
 * @returns Category page with server-filtered products.
 */
export default async function CategoryPageData({
  params,
  searchParams,
}: CategoryPageProps) {
  const [{ slug }, rawSearchParams] = await Promise.all([
    params,
    searchParams ?? Promise.resolve({}),
  ]);

  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const filters = normalizeFilters(rawSearchParams);

  let products: CategoryPageProduct[] = [];
  let totalProducts = 0;
  let totalPages = 0;
  let productsError = false;

  try {
    const result = await getProductsByCategory(slug, {
      page: filters.page,
      limit: CATEGORY_PAGE_SIZE,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      inStock: filters.inStock,
      sort: filters.sort,
    });

    products = result.items.map(prepareCategoryProduct);
    totalProducts = result.meta.total;
    totalPages = result.meta.totalPages;
  } catch {
    productsError = true;
  }

  const categoryImage = category.image
    ? getPublicMediaUrl(category.image)
    : "/images/cat-copy.jpg";

  const children = category.children.map((child) => ({
    ...child,
    imageUrl: child.image
      ? getPublicMediaUrl(child.image)
      : "/images/cat-copy.jpg",
  }));

  return (
    <CategoryPageContent
      category={{
        slug: category.slug,
        title: category.name,
        description: category.description ?? "",
        image: categoryImage,
        parent: category.parent,
        children,
      }}
      products={products}
      totalProducts={totalProducts}
      totalPages={totalPages}
      filters={filters}
      productsError={productsError}
    />
  );
}
