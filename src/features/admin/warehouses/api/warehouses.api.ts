import { clientApi } from "@/lib/api/client";

import type {
  AdminWarehouse,
  CreateWarehousePayload,
  UpdateWarehousePayload,
  WarehouseApiResponse,
} from "../types/warehouse.types";

/**
 * Retrieves all warehouses, including inactive warehouses.
 *
 * @returns All non-deleted warehouse records.
 */
export async function getAdminWarehouses(): Promise<AdminWarehouse[]> {
  const response =
    await clientApi<WarehouseApiResponse<AdminWarehouse[]>>(
      "/admin/warehouses",
    );

  return response.data;
}

/**
 * Retrieves one warehouse by its identifier.
 *
 * @param warehouseId - Warehouse database identifier.
 * @returns The requested warehouse.
 */
export async function getAdminWarehouse(
  warehouseId: number,
): Promise<AdminWarehouse> {
  const response = await clientApi<WarehouseApiResponse<AdminWarehouse>>(
    `/admin/warehouses/${warehouseId}`,
  );

  return response.data;
}

/**
 * Creates a new warehouse.
 *
 * @param payload - Warehouse name, unique code and optional status.
 * @returns The created warehouse.
 */
export async function createAdminWarehouse(
  payload: CreateWarehousePayload,
): Promise<AdminWarehouse> {
  const response = await clientApi<WarehouseApiResponse<AdminWarehouse>>(
    "/admin/warehouses",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Updates an existing warehouse.
 *
 * @param warehouseId - Warehouse database identifier.
 * @param payload - Fields to update.
 * @returns The updated warehouse.
 */
export async function updateAdminWarehouse(
  warehouseId: number,
  payload: UpdateWarehousePayload,
): Promise<AdminWarehouse> {
  const response = await clientApi<WarehouseApiResponse<AdminWarehouse>>(
    `/admin/warehouses/${warehouseId}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Soft-deletes a warehouse.
 *
 * The backend rejects deletion when stock or movement records reference it.
 *
 * @param warehouseId - Warehouse database identifier.
 * @returns Deletion confirmation.
 */
export async function deleteAdminWarehouse(
  warehouseId: number,
): Promise<{ id: number; deleted: true }> {
  const response = await clientApi<
    WarehouseApiResponse<{ id: number; deleted: true }>
  >(`/admin/warehouses/${warehouseId}`, {
    method: "DELETE",
  });

  return response.data;
}
