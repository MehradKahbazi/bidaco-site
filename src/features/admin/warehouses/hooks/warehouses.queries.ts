"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createAdminWarehouse,
  deleteAdminWarehouse,
  getAdminWarehouses,
  updateAdminWarehouse,
} from "../api/warehouses.api";

import type {
  CreateWarehousePayload,
  UpdateWarehousePayload,
} from "../types/warehouse.types";

/**
 * Shared query keys for administrative warehouses.
 *
 * This key is the single source of truth for warehouse data
 * across warehouse management and inventory features.
 */
export const warehouseKeys = {
  all: ["admin-warehouses"] as const,
  list: () => [...warehouseKeys.all, "list"] as const,
};

/**
 * Invalidates all warehouse-related queries.
 */
async function invalidateWarehouseQueries(
  queryClient: ReturnType<typeof useQueryClient>,
): Promise<void> {
  await queryClient.invalidateQueries({
    queryKey: warehouseKeys.all,
  });
}

/**
 * Retrieves all administrative warehouses.
 *
 * Includes both active and inactive warehouses.
 */
export function useAdminWarehouseList() {
  return useQuery({
    queryKey: warehouseKeys.list(),
    queryFn: getAdminWarehouses,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}

/**
 * Creates a warehouse.
 */
export function useCreateAdminWarehouse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateWarehousePayload) =>
      createAdminWarehouse(payload),
    onSuccess: () => invalidateWarehouseQueries(queryClient),
  });
}

/**
 * Updates an existing warehouse.
 */
export function useUpdateAdminWarehouse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      warehouseId,
      payload,
    }: {
      warehouseId: number;
      payload: UpdateWarehousePayload;
    }) => updateAdminWarehouse(warehouseId, payload),
    onSuccess: () => invalidateWarehouseQueries(queryClient),
  });
}

/**
 * Deletes a warehouse.
 */
export function useDeleteAdminWarehouse() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (warehouseId: number) => deleteAdminWarehouse(warehouseId),
    onSuccess: () => invalidateWarehouseQueries(queryClient),
  });
}
