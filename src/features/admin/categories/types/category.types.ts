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
 * Represents the common category fields returned by the admin API.
 */
export type AdminCategoryDetailApi = {
  id: number;
  name: string;
  slug: string;
  description: string | null;
  image: string | null;
  parentId: number | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
};

/**
 * Represents a category returned by the administrative listing endpoint.
 *
 * Includes the number of associated products.
 */
export type AdminCategoryApi = AdminCategoryDetailApi & {
  productCount: number;
};

/**
 * Represents the standard API response envelope.
 *
 * @template T Type of the response payload.
 */
export type CategoryApiEnvelope<T> = {
  success: boolean;
  data: T;
  meta: unknown;
};
