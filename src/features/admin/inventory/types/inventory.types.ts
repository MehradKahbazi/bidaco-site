import type { ApiResponse } from "@/lib/api/types";
import { AdminWarehouse } from "../../warehouses/types/warehouse.types";

/**
 * Supported inventory movement types defined by the backend.
 */
export type InventoryMovementType =
  | "PURCHASE"
  | "SALE"
  | "RETURN"
  | "RECEIPT"
  | "ISSUE"
  | "ADJUSTMENT"
  | "RESERVE"
  | "RELEASE";

/**
 * Product information included in inventory responses.
 */
export interface InventoryProduct {
  id: number;
  name: string;
  slug: string;
}

/**
 * Product variant included in stock and movement responses.
 */
export interface InventoryVariant {
  id: number;
  sku: string;
  product?: InventoryProduct | null;
}

/**
 * Warehouse information included in inventory responses.
 *
 * Uses only the warehouse fields required by inventory records.
 */
export type InventoryWarehouse = Pick<
  AdminWarehouse,
  "id" | "name" | "code" | "active"
>;

/**
 * Current quantity of one variant in one warehouse.
 */
export interface InventoryStock {
  id: number;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  createdAt: string;
  updatedAt: string;
  variant: InventoryVariant;
  warehouse: InventoryWarehouse;
}

/**
 * Aggregate quantities for all stock records matching the filters.
 */
export interface InventoryStockSummary {
  totalQuantity: number;
  reservedQuantity: number;
  availableQuantity: number;
}

/**
 * Pagination metadata returned by inventory endpoints.
 */
export interface InventoryPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/**
 * Paginated current inventory response data.
 */
export interface InventoryStocksData {
  items: InventoryStock[];
  summary: InventoryStockSummary;
  meta: InventoryPagination;
}

/**
 * User information exposed for an inventory movement actor.
 */
export interface InventoryMovementActor {
  id: number;
  firstName: string | null;
  lastName: string | null;
}

/**
 * Historical inventory movement record.
 */
export interface InventoryMovement {
  id: number;
  variantId: number;
  warehouseId: number;
  type: InventoryMovementType;
  quantity: number;
  beforeQuantity: number;
  afterQuantity: number;
  referenceType: string | null;
  referenceId: number | null;
  reason: string | null;
  createdAt: string;
  updatedAt: string;
  variant: InventoryVariant;
  warehouse: InventoryWarehouse;
  performedByUserId: number | null;
  performedBy: InventoryMovementActor | null;
}

/**
 * Paginated movement history response data.
 */
export interface InventoryMovementsData {
  items: InventoryMovement[];
  meta: InventoryPagination;
}

/**
 * Query parameters accepted by the stock listing endpoint.
 */
export interface InventoryStocksQuery {
  page?: number;
  limit?: number;
  warehouseId?: number;
  productId?: number;
  variantId?: number;
  search?: string;
}

/**
 * Query parameters accepted by the movement history endpoint.
 */
export interface InventoryMovementsQuery {
  page?: number;
  limit?: number;
  warehouseId?: number;
  productId?: number;
  variantId?: number;
  type?: InventoryMovementType;
  dateFrom?: string;
  dateTo?: string;
  search?: string;
}

/**
 * Payload accepted by the manual inventory adjustment endpoint.
 *
 * Positive quantityDelta increases stock.
 * Negative quantityDelta decreases stock.
 */
export interface CreateInventoryAdjustmentPayload {
  variantId: number;
  warehouseId: number;
  movementType: "RECEIPT" | "ISSUE" | "ADJUSTMENT";
  quantityDelta: number;
  reason: string;
}

/**
 * Updated stock balance returned after an adjustment.
 */
export interface InventoryAdjustmentStock {
  id: number;
  variantId: number;
  warehouseId: number;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
}

/**
 * Result of a successful manual inventory adjustment.
 */
export interface InventoryAdjustmentResult {
  stock: InventoryAdjustmentStock;
  movement: InventoryMovement;
}

/**
 * Standard API envelopes for inventory endpoints.
 */
export type InventoryApiResponse<T> = ApiResponse<T>;
