"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createAdminInventoryAdjustment,
  getAdminInventoryMovements,
  getAdminInventoryStocks,
} from "../api/inventory.api";

import { getAdminWarehouses } from "../../warehouses/api/warehouses.api";

import type {
  CreateInventoryAdjustmentPayload,
  InventoryMovementsQuery,
  InventoryStocksQuery,
} from "../types/inventory.types";

import { warehouseKeys } from "../../warehouses/hooks/warehouses.queries";

/**
 * Query keys used by inventory queries.
 */
export const inventoryKeys = {
  all: ["admin-inventory"] as const,

  stocks: (query: InventoryStocksQuery) =>
    [...inventoryKeys.all, "stocks", query] as const,

  movements: (query: InventoryMovementsQuery) =>
    [...inventoryKeys.all, "movements", query] as const,
};

/**
 * Retrieves all administrative warehouses.
 *
 * Both active and inactive warehouses are returned by the backend.
 *
 * Uses the shared warehouse query key and API function to keep
 * inventory and warehouse management data synchronized.
 *
 * @returns TanStack Query result containing warehouse records.
 */
export function useAdminWarehouses() {
  return useQuery({
    queryKey: warehouseKeys.list(),
    queryFn: getAdminWarehouses,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}

/**
 * Retrieves current inventory balances.
 *
 * @param query - Pagination and stock filters.
 * @returns TanStack Query result for inventory stocks.
 */
export function useAdminInventoryStocks(query: InventoryStocksQuery = {}) {
  return useQuery({
    queryKey: inventoryKeys.stocks(query),
    queryFn: () => getAdminInventoryStocks(query),
    staleTime: 30 * 1000,
    retry: false,
  });
}

/**
 * Retrieves inventory movement history.
 *
 * @param query - Pagination and movement filters.
 * @returns TanStack Query result for inventory movements.
 */
export function useAdminInventoryMovements(
  query: InventoryMovementsQuery = {},
) {
  return useQuery({
    queryKey: inventoryKeys.movements(query),
    queryFn: () => getAdminInventoryMovements(query),
    staleTime: 30 * 1000,
    retry: false,
  });
}

/**
 * Applies a manual inventory adjustment.
 *
 * Both stock and movement queries are invalidated after success so
 * all visible inventory data is synchronized with the backend.
 *
 * @returns TanStack Query mutation for manual stock adjustment.
 */
export function useCreateAdminInventoryAdjustment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateInventoryAdjustmentPayload) =>
      createAdminInventoryAdjustment(payload),

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: [...inventoryKeys.all, "stocks"],
        }),
        queryClient.invalidateQueries({
          queryKey: [...inventoryKeys.all, "movements"],
        }),
      ]);
    },
  });
}
