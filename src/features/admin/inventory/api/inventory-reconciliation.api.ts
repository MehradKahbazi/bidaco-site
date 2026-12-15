import { clientApi } from "@/lib/api/client";

import type {
  InventoryReconciliationApiResponse,
  InventoryReconciliationData,
  InventoryReconciliationQuery,
} from "../types/inventory-reconciliation.types";

/**
 * Converts reconciliation filters into an encoded query string.
 *
 * Undefined, null and empty string values are omitted.
 *
 * @param query Reconciliation filters and pagination parameters.
 * @returns Encoded query string.
 */
function buildReconciliationQueryString(
  query: InventoryReconciliationQuery,
): string {
  const params = new URLSearchParams();

  Object.entries(query).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") {
      return;
    }

    params.set(key, String(value));
  });

  const queryString = params.toString();

  return queryString ? `?${queryString}` : "";
}

/**
 * Retrieves inventory reconciliation results.
 *
 * @param query Reconciliation filters and pagination parameters.
 * @returns Reconciliation records, summary and pagination metadata.
 */
export async function getAdminInventoryReconciliation(
  query: InventoryReconciliationQuery = {},
): Promise<InventoryReconciliationData> {
  const queryString = buildReconciliationQueryString(query);

  const response = await clientApi<InventoryReconciliationApiResponse>(
    `/admin/inventory/reconciliation${queryString}`,
  );

  return response.data;
}
