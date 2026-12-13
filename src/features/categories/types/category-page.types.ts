import type { StorefrontProduct } from "@/features/products/types/product.types";
import type { ProductSortOrder } from "@/features/products/api/products.api";
import type { Category } from "./category.types";

/** Product data prepared for category listing. */
export type CategoryPageProduct = StorefrontProduct & {
  /** Fully resolved public URL of the primary product image. */
  imageUrl: string | null;
};

/** Category information required by the category page. */
export type CategoryPageCategory = {
  slug: string;
  title: string;
  description: string;
  image: string;
  parent: Category | null;
  children: (Category & {
    imageUrl: string;
  })[];
};

/** Filters applied to a category product listing. */
export type CategoryPageFilters = {
  /** Minimum product price. */
  minPrice?: number;
  /** Maximum product price. */
  maxPrice?: number;
  /** Whether only available products should be returned. */
  inStock: boolean;
  /** Active sorting option. */
  sort: ProductSortOrder;
  /** Current page number. */
  page: number;
};

/** Properties required by the category page presentation. */
export type CategoryPageContentProps = {
  /** Current category information. */
  category: CategoryPageCategory;
  /** Products returned by the backend. */
  products: CategoryPageProduct[];
  /** Total number of matching products. */
  totalProducts: number;
  /** Total number of available pages. */
  totalPages: number;
  /** Current listing filters. */
  filters: CategoryPageFilters;
  /** Indicates whether product loading failed. */
  productsError?: boolean;
};

/** Query parameters accepted by the category route. */
export type CategorySearchParams = {
  page?: string;
  minPrice?: string;
  maxPrice?: string;
  inStock?: string;
  sort?: string;
};

/** Props received by the dynamic category route. */
export type CategoryPageProps = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<CategorySearchParams>;
};
