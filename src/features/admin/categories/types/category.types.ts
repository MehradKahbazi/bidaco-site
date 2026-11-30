/**
 * Defines the status options displayed in the admin category interface.
 */
export type AdminCategoryStatus = "active" | "inactive";

/**
 * Represents a category as displayed by the current admin UI.
 */
export type AdminCategory = {
  id: string;
  title: string;
  slug: string;
  description: string;
  parentId: string | null;
  productCount: number;
  status: AdminCategoryStatus;
  image: string;
  createdAt: string;
};

/**
 * Represents a category returned by the admin API.
 */
export type AdminCategoryApi = {
  /** Unique identifier of the category. */
  id: number;

  /** Display name of the category. */
  name: string;

  /** URL-friendly identifier of the category. */
  slug: string;

  /** Optional category description. */
  description: string | null;

  /** Optional category image URL. */
  image: string | null;

  /** Parent category identifier, or null for root categories. */
  parentId: number | null;

  /** Indicates whether the category is active. */
  active: boolean;

  /** Number of products associated with the category. */
  productCount: number;

  /** Date when the category was created. */
  createdAt: string;

  /** Date when the category was last updated. */
  updatedAt: string;
};

/**
 * Represents the standard API response envelope.
 *
 * @template T Type of the response payload.
 */
export type CategoryApiEnvelope<T> = {
  /** Indicates whether the request was successful. */
  success: boolean;

  /** Response payload returned by the API. */
  data: T;

  /** Additional response metadata. */
  meta: unknown;
};
