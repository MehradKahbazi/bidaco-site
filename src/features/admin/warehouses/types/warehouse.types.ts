/**
 * Represents a warehouse returned by the administration API.
 */
export interface AdminWarehouse {
  id: number;
  name: string;
  code: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Standard API response envelope.
 */
export interface WarehouseApiResponse<T> {
  success: boolean;
  data: T;
  meta: unknown | null;
}

/**
 * Payload used to create a warehouse.
 */
export interface CreateWarehousePayload {
  name: string;
  code: string;
  active?: boolean;
}

/**
 * Payload used to partially update a warehouse.
 */
export type UpdateWarehousePayload = Partial<CreateWarehousePayload>;

/**
 * Status filter available in the warehouse listing.
 */
export type WarehouseStatusFilter = "all" | "active" | "inactive";
