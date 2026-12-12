"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  adminOrderKeys,
  cancelAdminOrder,
  getAdminOrder,
  getAdminOrders,
  updateAdminOrderStatus,
} from "../api/admin-orders.api";

import type { AdminOrdersQuery } from "../api/admin-orders.api";
import type { AdminOrderStatus } from "../types/admin-order-api.types";

/**
 * Retrieves the paginated administrative order listing.
 *
 * @param query - Pagination and filtering parameters.
 * @returns React Query result containing orders and pagination metadata.
 */
export function useAdminOrders(query: AdminOrdersQuery = {}) {
  return useQuery({
    queryKey: adminOrderKeys.list(query),
    queryFn: () => getAdminOrders(query),
    staleTime: 15 * 1000,
    retry: false,
  });
}

/**
 * Retrieves one administrative order.
 *
 * @param orderId - Order identifier.
 * @returns React Query result for the requested order.
 */
export function useAdminOrder(orderId: number) {
  return useQuery({
    queryKey: adminOrderKeys.detail(orderId),
    queryFn: () => getAdminOrder(orderId),
    enabled: Number.isSafeInteger(orderId) && orderId > 0,
    staleTime: 15 * 1000,
    retry: false,
  });
}

/**
 * Invalidates administrative order queries after an update.
 *
 * @param queryClient - Active React Query client.
 * @returns Promise resolved after invalidation.
 */
async function invalidateAdminOrderQueries(
  queryClient: ReturnType<typeof useQueryClient>,
): Promise<void> {
  await queryClient.invalidateQueries({
    queryKey: adminOrderKeys.all,
  });
}

/**
 * Updates an order's fulfillment status and optional tracking number.
 *
 * @returns Mutation for advancing an order.
 */
export function useUpdateAdminOrderStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      orderId,
      status,
      trackingNumber,
    }: {
      orderId: number;
      status: AdminOrderStatus;
      trackingNumber?: string;
    }) => updateAdminOrderStatus(orderId, status, trackingNumber),
    onSuccess: () => invalidateAdminOrderQueries(queryClient),
  });
}

/**
 * Cancels a pending order.
 *
 * @returns Mutation for canceling an order.
 */
export function useCancelAdminOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (orderId: number) => cancelAdminOrder(orderId),
    onSuccess: () => invalidateAdminOrderQueries(queryClient),
  });
}
