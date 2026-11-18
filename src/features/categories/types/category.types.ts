/**
 * Represents a category returned by the public storefront API.
 */
export interface Category {
  /** Unique category identifier. */
  id: number;
  /** Category display name. */
  name: string;
  /** URL-friendly category identifier. */
  slug: string;
  /** Optional category description. */
  description: string | null;
  /** Optional category image path or URL. */
  image: string | null;
  /** Active parent category identifier, when available. */
  parentId: number | null;
  /** Category creation timestamp. */
  createdAt: string;
  /** Category last-update timestamp. */
  updatedAt: string;
}

/**
 * Represents a category with its active parent and direct active children.
 */
export interface CategoryDetail extends Category {
  /** Active parent category, or null for a root category. */
  parent: Category | null;
  /** Direct active child categories. */
  children: Category[];
}
