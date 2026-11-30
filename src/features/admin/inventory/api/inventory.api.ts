import { clientApi } from "@/lib/api/client";

import type {
  CreateInventoryAdjustmentPayload,
  InventoryAdjustmentResult,
  InventoryApiResponse,
  InventoryMovementsData,
  InventoryMovementsQuery,
  InventoryStocksData,
  InventoryStocksQuery,
} from "../types/inventory.types";

/**
 * Converts an object of query parameters into a URL query string.
 *
 * Undefined, null and empty string values are omitted.
 *
 * @param params - Query parameter object.
 * @returns Encoded query string, including the leading question mark.
 */
function buildQueryString(params: object): string {
  const searchParams = new URLSearchParams();

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") {
      return;
    }

    searchParams.set(key, String(value));
  });

  const queryString = searchParams.toString();

  return queryString ? `?${queryString}` : "";
}

/**
 * Retrieves current inventory balances from the backend.
 *
 * Each returned item represents one product variant in one warehouse.
 *
 * @param query - Pagination and optional stock filters.
 * @returns Stock records, aggregate quantities and pagination metadata.
 */
export async function getAdminInventoryStocks(
  query: InventoryStocksQuery = {},
): Promise<InventoryStocksData> {
  const queryString = buildQueryString(query);

  const response = await clientApi<InventoryApiResponse<InventoryStocksData>>(
    `/admin/inventory/stocks${queryString}`,
  );

  return response.data;
}

/**
 * Retrieves inventory movement history from the backend.
 *
 * Supports filtering by warehouse, product, variant, movement type,
 * date range and product variant SKU.
 *
 * @param query - Pagination and optional movement filters.
 * @returns Movement records and pagination metadata.
 */
export async function getAdminInventoryMovements(
  query: InventoryMovementsQuery = {},
): Promise<InventoryMovementsData> {
  const queryString = buildQueryString(query);

  const response = await clientApi<
    InventoryApiResponse<InventoryMovementsData>
  >(`/admin/inventory/movements${queryString}`);

  return response.data;
}

/**
 * Applies a manual stock adjustment to a product variant in a warehouse.
 *
 * The backend updates the stock balance and creates its corresponding
 * inventory movement in a single database transaction.
 *
 * @param payload - Variant, warehouse, signed quantity delta and reason.
 * @returns Updated stock balance and the created movement.
 */
export async function createAdminInventoryAdjustment(
  payload: CreateInventoryAdjustmentPayload,
): Promise<InventoryAdjustmentResult> {
  const response = await clientApi<
    InventoryApiResponse<InventoryAdjustmentResult>
  >("/admin/inventory/adjustments", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return response.data;
}
