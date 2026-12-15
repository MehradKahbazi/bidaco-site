import type {
  InventoryPagination,
  InventoryProduct,
  InventoryWarehouse,
  InventoryVariant,
  InventoryApiResponse,
} from "./inventory.types";

/**
 * Supported inventory reconciliation statuses.
 */
export type InventoryReconciliationStatus =
  | "CONSISTENT"
  | "CHAIN_MISMATCH"
  | "CURRENT_STOCK_MISMATCH"
  | "RESERVED_STOCK_MISMATCH"
  | "INVALID_MOVEMENT"
  | "INCOMPLETE_HISTORY"
  | "MISSING_STOCK"
  | "DELETED_MOVEMENT"
  | "DELETED_STOCK";

/**
 * Stock information associated with a reconciliation record.
 */
export interface InventoryReconciliationStock {
  id: number;
  quantity: number;
  reservedQuantity: number;
  deletedAt: string | null;
}

/**
 * Reconciliation result for one product variant and warehouse.
 */
export interface InventoryReconciliationRecord {
  variantId: number;
  warehouseId: number;
  variant: InventoryVariant & {
    product?: InventoryProduct | null;
  };
  warehouse: InventoryWarehouse;
  stock: InventoryReconciliationStock | null;
  issues: InventoryReconciliationStatus[];
  status: InventoryReconciliationStatus;
  movementCount: number;
  firstMovementBeforeQuantity: number | null;
  lastMovementAfterQuantity: number | null;
  currentQuantity: number | null;
  difference: number | null;
  calculatedReservedQuantity: number | null;
  reservedDifference: number | null;
}

/**
 * Summary of reconciliation records grouped by primary status.
 */
export interface InventoryReconciliationSummary {
  total: number;
  byStatus: Record<InventoryReconciliationStatus, number>;
}

/**
 * Paginated reconciliation response.
 */
export interface InventoryReconciliationData {
  items: InventoryReconciliationRecord[];
  summary: InventoryReconciliationSummary;
  meta: InventoryPagination;
}

/**
 * Query parameters accepted by the reconciliation endpoint.
 */
export interface InventoryReconciliationQuery {
  page?: number;
  limit?: number;
  warehouseId?: number;
  productId?: number;
  variantId?: number;
  status?: InventoryReconciliationStatus;
  search?: string;
}

/**
 * Standard API response for inventory reconciliation.
 */
export type InventoryReconciliationApiResponse =
  InventoryApiResponse<InventoryReconciliationData>;
