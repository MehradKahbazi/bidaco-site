import type { StorefrontProduct } from "@/features/products/types/product.types";

/**
 * Product data prepared by the server for category-page rendering.
 */
export type CategoryPageProduct = StorefrontProduct & {
  /** Fully resolved public URL of the primary product image. */
  imageUrl: string | null;
};

/**
 * Category information required by the category page.
 */
export type CategoryPageCategory = {
  /** Category slug. */
  slug: string;

  /** Category display title. */
  title: string;

  /** Category description. */
  description: string;

  /** Absolute public URL of the category image. */
  image: string;
};

/**
 * Properties required by the interactive category page.
 */
export type CategoryPageContentProps = {
  /** Current category information. */
  category: CategoryPageCategory;

  /** Products returned by the public category products API. */
  products: CategoryPageProduct[];

  /** Total matching products reported by the backend. */
  totalProducts: number;

  /** Indicates whether loading products from the backend failed. */
  productsError?: boolean;
};

/**
 * Props received by the dynamic category route.
 */
export type CategoryPageProps = {
  /** Dynamic category route parameters. */
  params: Promise<{ slug: string }>;
};
