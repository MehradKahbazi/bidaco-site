"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  customerOrderKeys,
  getCustomerOrder,
  getCustomerOrders,
} from "../api/orders.api";

import type { CustomerOrdersQuery } from "../api/orders.api";

import { processCheckoutTestPayment } from "@/features/checkout/api/checkout.api";

/**
 * Retrieves the authenticated customer's paginated orders.
 *
 * @param query - Pagination and status filters.
 * @returns React Query result containing orders and pagination metadata.
 */
export function useCustomerOrders(query: CustomerOrdersQuery = {}) {
  return useQuery({
    queryKey: customerOrderKeys.list(query),
    queryFn: () => getCustomerOrders(query),
    staleTime: 30 * 1000,
    retry: false,
  });
}

/**
 * Retrieves one customer order.
 *
 * @param orderId - Order identifier.
 * @returns React Query result for the requested order.
 */
export function useCustomerOrder(orderId: number) {
  return useQuery({
    queryKey: customerOrderKeys.detail(orderId),
    queryFn: () => getCustomerOrder(orderId),
    enabled: Number.isSafeInteger(orderId) && orderId > 0,
    staleTime: 30 * 1000,
    retry: false,
  });
}

/**
 * Retries the test payment for a customer order.
 *
 * @param orderId - Order identifier.
 * @returns Mutation for retrying the payment.
 */
export function useRetryCustomerOrderPayment(orderId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => processCheckoutTestPayment(orderId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: customerOrderKeys.detail(orderId),
      });

      await queryClient.invalidateQueries({
        queryKey: customerOrderKeys.lists(),
      });
    },
  });
}
