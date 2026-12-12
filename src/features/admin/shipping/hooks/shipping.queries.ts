"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  createAdminShippingMethod,
  deleteAdminShippingMethod,
  getAdminShippingMethods,
  shippingMethodKeys,
  updateAdminShippingMethod,
} from "../api/shipping.api";

import type {
  CreateShippingMethodPayload,
  UpdateShippingMethodPayload,
} from "../types/shipping.types";

/**
 * Invalidates all administrative shipping method queries.
 *
 * @param queryClient - Active React Query client.
 * @returns Promise resolved after query invalidation.
 */
async function invalidateShippingMethodQueries(
  queryClient: ReturnType<typeof useQueryClient>,
): Promise<void> {
  await queryClient.invalidateQueries({
    queryKey: shippingMethodKeys.all,
  });
}

/**
 * Retrieves all administrative shipping methods.
 *
 * Includes both active and inactive methods.
 *
 * @returns Shipping method list query.
 */
export function useAdminShippingMethodList() {
  return useQuery({
    queryKey: shippingMethodKeys.list(),
    queryFn: getAdminShippingMethods,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });
}

/**
 * Creates a shipping method.
 *
 * @returns Shipping method creation mutation.
 */
export function useCreateAdminShippingMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateShippingMethodPayload) =>
      createAdminShippingMethod(payload),
    onSuccess: () => invalidateShippingMethodQueries(queryClient),
  });
}

/**
 * Updates an existing shipping method.
 *
 * @returns Shipping method update mutation.
 */
export function useUpdateAdminShippingMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      shippingMethodId,
      payload,
    }: {
      shippingMethodId: number;
      payload: UpdateShippingMethodPayload;
    }) => updateAdminShippingMethod(shippingMethodId, payload),
    onSuccess: () => invalidateShippingMethodQueries(queryClient),
  });
}

/**
 * Deletes a shipping method.
 *
 * @returns Shipping method deletion mutation.
 */
export function useDeleteAdminShippingMethod() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (shippingMethodId: number) =>
      deleteAdminShippingMethod(shippingMethodId),
    onSuccess: () => invalidateShippingMethodQueries(queryClient),
  });
}
