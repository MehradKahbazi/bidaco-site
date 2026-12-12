"use client";

import { useQuery } from "@tanstack/react-query";

import {
  adminCustomerKeys,
  getAdminCustomer,
  getAdminCustomers,
} from "../api/admin-customers.api";

import type { AdminCustomersQuery } from "../types/admin-customer-api.types";

/**
 * Retrieves the paginated administrative customer listing.
 *
 * @param query - Pagination and filtering parameters.
 * @returns React Query result containing customers and pagination metadata.
 */
export function useAdminCustomers(query: AdminCustomersQuery) {
  return useQuery({
    queryKey: adminCustomerKeys.list(query),
    queryFn: () => getAdminCustomers(query),
    staleTime: 15 * 1000,
    retry: false,
  });
}

/**
 * Retrieves one administrative customer with order history.
 *
 * @param customerId - Customer identifier.
 * @returns React Query result for the requested customer.
 */
export function useAdminCustomer(customerId: number) {
  return useQuery({
    queryKey: adminCustomerKeys.detail(customerId),
    queryFn: () => getAdminCustomer(customerId),
    enabled: Number.isSafeInteger(customerId) && customerId > 0,
    staleTime: 15 * 1000,
    retry: false,
  });
}
