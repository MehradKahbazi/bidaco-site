"use client";

import { useQuery } from "@tanstack/react-query";

import { getAdminOrderPayments } from "../types/admin-payments.api";

/**
 * Query keys for administrative order payment requests.
 */
export const adminPaymentKeys = {
  all: ["admin", "order-payments"] as const,

  order: (orderId: number) => [...adminPaymentKeys.all, orderId] as const,
};

/**
 * Retrieves payment attempts and transaction histories for an order.
 *
 * @param orderId - Order identifier.
 * @returns React Query result containing administrative payments.
 */
export function useAdminOrderPayments(orderId: number) {
  return useQuery({
    queryKey: adminPaymentKeys.order(orderId),
    queryFn: () => getAdminOrderPayments(orderId),
    enabled: Number.isSafeInteger(orderId) && orderId > 0,
    staleTime: 15 * 1000,
    retry: false,
  });
}
