import { clientApi } from "@/lib/api/client";

import type {
  AdminCategoryApi,
  AdminCategoryDetailApi,
  CategoryApiEnvelope,
} from "../types/category.types";

/**
 * Query keys used by the administrative category API.
 */
export const adminCategoryKeys = {
  all: ["admin", "categories"] as const,
  lists: () => [...adminCategoryKeys.all, "list"] as const,
  list: () => [...adminCategoryKeys.lists()] as const,
  details: () => [...adminCategoryKeys.all, "detail"] as const,
  detail: (id: number) => [...adminCategoryKeys.details(), id] as const,
};

/**
 * Defines the payload required to create a category.
 */
export type CreateCategoryPayload = {
  name: string;
  slug?: string;
  description?: string | null;
  image?: string | null;
  parentId?: number | null;
  active?: boolean;
};

/**
 * Defines the fields that can be changed on an existing category.
 */
export type UpdateCategoryPayload = Partial<CreateCategoryPayload>;

/**
 * Retrieves all administrative categories.
 *
 * @returns All categories, including inactive categories and product counts.
 */
export async function getAdminCategories(): Promise<AdminCategoryApi[]> {
  const response =
    await clientApi<CategoryApiEnvelope<AdminCategoryApi[]>>(
      "/admin/categories",
    );

  return response.data;
}

/**
 * Retrieves one administrative category.
 *
 * @param categoryId - ID of the category to retrieve.
 * @returns The requested category without listing-only product count.
 */
export async function getAdminCategory(
  categoryId: number,
): Promise<AdminCategoryDetailApi> {
  const response = await clientApi<CategoryApiEnvelope<AdminCategoryDetailApi>>(
    `/admin/categories/${categoryId}`,
  );

  return response.data;
}

/**
 * Creates a new administrative category.
 *
 * @param payload - Category data accepted by the backend.
 * @returns The newly created category.
 */
export async function createAdminCategory(
  payload: CreateCategoryPayload,
): Promise<AdminCategoryDetailApi> {
  const response = await clientApi<CategoryApiEnvelope<AdminCategoryDetailApi>>(
    "/admin/categories",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Updates an existing administrative category.
 *
 * @param categoryId - ID of the category to update.
 * @param payload - Fields that should be updated.
 * @returns The updated category.
 */
export async function updateAdminCategory(
  categoryId: number,
  payload: UpdateCategoryPayload,
): Promise<AdminCategoryDetailApi> {
  const response = await clientApi<CategoryApiEnvelope<AdminCategoryDetailApi>>(
    `/admin/categories/${categoryId}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Deletes an administrative category.
 *
 * @param categoryId - ID of the category to delete.
 * @returns The deletion confirmation.
 */
export async function deleteAdminCategory(
  categoryId: number,
): Promise<{ id: number; deleted: true }> {
  const response = await clientApi<
    CategoryApiEnvelope<{ id: number; deleted: true }>
  >(`/admin/categories/${categoryId}`, {
    method: "DELETE",
  });

  return response.data;
}
