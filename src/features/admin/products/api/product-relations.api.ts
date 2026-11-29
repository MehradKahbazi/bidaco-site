import { clientApi } from "@/lib/api/client";
import type { ApiResponse } from "@/lib/api/types";

/**
 * Supported semantic relationship types between products.
 */
export type ProductRelationType =
  | "RELATED"
  | "SIMILAR"
  | "COMPLEMENTARY"
  | "FREQUENTLY_BOUGHT_TOGETHER";

/**
 * Represents the target product returned with an administrative relation.
 */
export interface AdminRelatedProduct {
  id: number;
  name: string;
  slug: string;
  status: string;
}

/**
 * Represents one directed relationship owned by a product.
 */
export interface AdminProductRelation {
  id: number;
  type: ProductRelationType;
  sortOrder: number;
  relatedProduct: AdminRelatedProduct | null;
  createdAt: string;
  updatedAt: string;
}

/**
 * Represents the complete list of outgoing relationships for a product.
 */
export interface AdminProductRelationsData {
  productId: number;
  items: AdminProductRelation[];
}

/**
 * Payload required to create a product relationship.
 */
export interface CreateProductRelationPayload {
  relatedProductId: number;
  type: ProductRelationType;
  sortOrder?: number;
}

/**
 * Payload accepted when updating a product relationship.
 */
export interface UpdateProductRelationPayload {
  type?: ProductRelationType;
  sortOrder?: number;
}

/**
 * Retrieves all outgoing relationships belonging to a product.
 *
 * @param productId - Source product identifier.
 * @returns Product relationships grouped in the backend response.
 */
export async function getAdminProductRelations(
  productId: number,
): Promise<AdminProductRelationsData> {
  const response = await clientApi<ApiResponse<AdminProductRelationsData>>(
    `/admin/products/${productId}/relations`,
  );

  return response.data;
}

/**
 * Creates a directed relationship from one product to another.
 *
 * @param productId - Source product identifier.
 * @param payload - Target product, relationship type and display order.
 * @returns The created relationship.
 */
export async function createAdminProductRelation(
  productId: number,
  payload: CreateProductRelationPayload,
): Promise<AdminProductRelation> {
  const response = await clientApi<ApiResponse<AdminProductRelation>>(
    `/admin/products/${productId}/relations`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Updates the type or display order of an existing relationship.
 *
 * @param productId - Source product identifier.
 * @param relationId - Relationship identifier.
 * @param payload - Fields to update.
 * @returns The updated relationship.
 */
export async function updateAdminProductRelation(
  productId: number,
  relationId: number,
  payload: UpdateProductRelationPayload,
): Promise<AdminProductRelation> {
  const response = await clientApi<ApiResponse<AdminProductRelation>>(
    `/admin/products/${productId}/relations/${relationId}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Soft-deletes a relationship belonging to a product.
 *
 * @param productId - Source product identifier.
 * @param relationId - Relationship identifier.
 * @returns Deletion confirmation.
 */
export async function deleteAdminProductRelation(
  productId: number,
  relationId: number,
): Promise<{ id: number; deleted: true }> {
  const response = await clientApi<ApiResponse<{ id: number; deleted: true }>>(
    `/admin/products/${productId}/relations/${relationId}`,
    {
      method: "DELETE",
    },
  );

  return response.data;
}
