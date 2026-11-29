import { clientApi } from "@/lib/api/client";

import type {
  AdminAttribute,
  ApiEnvelope,
  AttributeValue,
} from "../types/attribute.types";

/**
 * Defines the payload required to create an attribute.
 */
export type CreateAttributePayload = {
  name: string;
  slug: string;
  type: AdminAttribute["type"];
  scope: AdminAttribute["scope"];
  unit?: string | null;
  filterable?: boolean;
  searchable?: boolean;
  sortOrder?: number;
  active?: boolean;
};

/**
 * Defines the fields that can be changed on an existing attribute.
 */
export type UpdateAttributePayload = Partial<CreateAttributePayload>;

/**
 * Defines the payload required to create a selectable attribute value.
 */
export type CreateAttributeValuePayload = {
  value: string;
  slug?: string | null;
  colorHex?: string | null;
  sortOrder?: number | null;
};

/**
 * Defines the fields that can be changed on an existing attribute value.
 */
export type UpdateAttributeValuePayload = Partial<CreateAttributeValuePayload>;

/**
 * Retrieves all administrative attributes with their selectable values.
 *
 * @returns All attributes ordered by their configured sort order.
 */
export async function getAdminAttributes(): Promise<AdminAttribute[]> {
  const response = await clientApi<ApiEnvelope<AdminAttribute[]>>(
    "/admin/catalog/attributes",
  );

  return response.data;
}

/**
 * Retrieves one administrative attribute with its selectable values.
 *
 * @param attributeId - ID of the attribute to retrieve.
 * @returns The requested attribute.
 */
export async function getAdminAttribute(
  attributeId: number,
): Promise<AdminAttribute> {
  const response = await clientApi<ApiEnvelope<AdminAttribute>>(
    `/admin/catalog/attributes/${attributeId}`,
  );

  return response.data;
}

/**
 * Creates a new administrative attribute.
 *
 * @param payload - Attribute data accepted by the backend.
 * @returns The newly created attribute.
 */
export async function createAdminAttribute(
  payload: CreateAttributePayload,
): Promise<AdminAttribute> {
  const response = await clientApi<ApiEnvelope<AdminAttribute>>(
    "/admin/catalog/attributes",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Updates an existing administrative attribute.
 *
 * @param attributeId - ID of the attribute to update.
 * @param payload - Fields that should be updated.
 * @returns The updated attribute.
 */
export async function updateAdminAttribute(
  attributeId: number,
  payload: UpdateAttributePayload,
): Promise<AdminAttribute> {
  const response = await clientApi<ApiEnvelope<AdminAttribute>>(
    `/admin/catalog/attributes/${attributeId}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Deletes an administrative attribute.
 *
 * @param attributeId - ID of the attribute to delete.
 * @returns The deletion confirmation.
 */
export async function deleteAdminAttribute(
  attributeId: number,
): Promise<{ id: number; deleted: true }> {
  const response = await clientApi<ApiEnvelope<{ id: number; deleted: true }>>(
    `/admin/catalog/attributes/${attributeId}`,
    {
      method: "DELETE",
    },
  );

  return response.data;
}

/**
 * Creates a selectable value under an existing attribute.
 *
 * @param attributeId - ID of the parent attribute.
 * @param payload - Selectable value data.
 * @returns The newly created attribute value.
 */
export async function createAdminAttributeValue(
  attributeId: number,
  payload: CreateAttributeValuePayload,
): Promise<AttributeValue> {
  const response = await clientApi<ApiEnvelope<AttributeValue>>(
    `/admin/catalog/attributes/${attributeId}/values`,
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Updates a selectable value belonging to an attribute.
 *
 * @param attributeId - ID of the parent attribute.
 * @param valueId - ID of the value to update.
 * @param payload - Fields that should be updated.
 * @returns The updated attribute value.
 */
export async function updateAdminAttributeValue(
  attributeId: number,
  valueId: number,
  payload: UpdateAttributeValuePayload,
): Promise<AttributeValue> {
  const response = await clientApi<ApiEnvelope<AttributeValue>>(
    `/admin/catalog/attributes/${attributeId}/values/${valueId}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Deletes a selectable value belonging to an attribute.
 *
 * @param attributeId - ID of the parent attribute.
 * @param valueId - ID of the value to delete.
 * @returns The deletion confirmation.
 */
export async function deleteAdminAttributeValue(
  attributeId: number,
  valueId: number,
): Promise<{ id: number; deleted: true }> {
  const response = await clientApi<ApiEnvelope<{ id: number; deleted: true }>>(
    `/admin/catalog/attributes/${attributeId}/values/${valueId}`,
    {
      method: "DELETE",
    },
  );

  return response.data;
}
