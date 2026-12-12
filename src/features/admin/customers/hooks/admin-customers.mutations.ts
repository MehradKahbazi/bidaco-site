"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";

import {
  adminCustomerKeys,
  updateAdminCustomerStatus,
} from "../api/admin-customers.api";

import type { AdminCustomerStatus } from "../types/admin-customer-api.types";

/**
 * Updates a customer's account status and refreshes customer queries.
 *
 * @returns Mutation for blocking or activating a customer account.
 */
export function useUpdateAdminCustomerStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      customerId,
      status,
    }: {
      customerId: number;
      status: AdminCustomerStatus;
    }) => updateAdminCustomerStatus(customerId, status),

    onSuccess: async (_customer, variables) => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: adminCustomerKeys.lists(),
        }),
        queryClient.invalidateQueries({
          queryKey: adminCustomerKeys.detail(variables.customerId),
        }),
      ]);
    },
  });
}
