import { clientApi } from "@/lib/api/client";

import type {
  AdminShippingMethod,
  CreateShippingMethodPayload,
  ShippingApiResponse,
  UpdateShippingMethodPayload,
} from "../types/shipping.types";

/**
 * Query keys used by administrative shipping method queries.
 */
export const shippingMethodKeys = {
  all: ["admin", "shipping-methods"] as const,
  lists: () => [...shippingMethodKeys.all, "list"] as const,
  list: () => [...shippingMethodKeys.lists()] as const,
  details: () => [...shippingMethodKeys.all, "detail"] as const,
  detail: (id: number) => [...shippingMethodKeys.details(), id] as const,
};

/**
 * Retrieves all shipping methods, including inactive methods.
 *
 * @returns All non-deleted shipping methods.
 */
export async function getAdminShippingMethods(): Promise<
  AdminShippingMethod[]
> {
  const response = await clientApi<ShippingApiResponse<AdminShippingMethod[]>>(
    "/admin/shipping-methods",
  );

  return response.data;
}

/**
 * Retrieves one shipping method by its identifier.
 *
 * @param shippingMethodId - Shipping method database identifier.
 * @returns The requested shipping method.
 */
export async function getAdminShippingMethod(
  shippingMethodId: number,
): Promise<AdminShippingMethod> {
  const response = await clientApi<ShippingApiResponse<AdminShippingMethod>>(
    `/admin/shipping-methods/${shippingMethodId}`,
  );

  return response.data;
}

/**
 * Creates a new shipping method.
 *
 * @param payload - Shipping method name, price and optional status.
 * @returns The created shipping method.
 */
export async function createAdminShippingMethod(
  payload: CreateShippingMethodPayload,
): Promise<AdminShippingMethod> {
  const response = await clientApi<ShippingApiResponse<AdminShippingMethod>>(
    "/admin/shipping-methods",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Updates an existing shipping method.
 *
 * @param shippingMethodId - Shipping method database identifier.
 * @param payload - Fields to update.
 * @returns The updated shipping method.
 */
export async function updateAdminShippingMethod(
  shippingMethodId: number,
  payload: UpdateShippingMethodPayload,
): Promise<AdminShippingMethod> {
  const response = await clientApi<ShippingApiResponse<AdminShippingMethod>>(
    `/admin/shipping-methods/${shippingMethodId}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Soft-deletes a shipping method.
 *
 * The backend rejects deletion when existing shipments reference it.
 *
 * @param shippingMethodId - Shipping method database identifier.
 * @returns Deletion confirmation.
 */
export async function deleteAdminShippingMethod(
  shippingMethodId: number,
): Promise<{ id: number; deleted: boolean }> {
  const response = await clientApi<
    ShippingApiResponse<{ id: number; deleted: boolean }>
  >(`/admin/shipping-methods/${shippingMethodId}`, {
    method: "DELETE",
  });

  return response.data;
}
