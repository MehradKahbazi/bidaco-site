"use client";

import { useQuery } from "@tanstack/react-query";

import { getAdminInventoryReconciliation } from "../api/inventory-reconciliation.api";

import type { InventoryReconciliationQuery } from "../types/inventory-reconciliation.types";

/**
 * Query keys used by inventory reconciliation queries.
 */
export const inventoryReconciliationKeys = {
  all: ["admin-inventory-reconciliation"] as const,

  list: (query: InventoryReconciliationQuery) =>
    [...inventoryReconciliationKeys.all, query] as const,
};

/**
 * Retrieves inventory reconciliation results.
 *
 * @param query Reconciliation filters and pagination parameters.
 * @returns TanStack Query result containing reconciliation data.
 */
export function useAdminInventoryReconciliation(
  query: InventoryReconciliationQuery = {},
) {
  return useQuery({
    queryKey: inventoryReconciliationKeys.list(query),
    queryFn: () => getAdminInventoryReconciliation(query),
    staleTime: 30 * 1000,
    retry: false,
  });
}
