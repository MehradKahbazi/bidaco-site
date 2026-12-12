import { clientApi } from "@/lib/api/client";

import type {
  AdminCustomerApiResponse,
  AdminCustomersPage,
  AdminCustomersQuery,
} from "../types/admin-customer-api.types";

/**
 * Default number of customers requested per listing page.
 */
export const ADMIN_CUSTOMERS_PAGE_SIZE = 20;

/**
 * Query keys for administrative customer requests.
 */
export const adminCustomerKeys = {
  all: ["admin", "customers"] as const,
  lists: () => [...adminCustomerKeys.all, "list"] as const,
  list: (query: AdminCustomersQuery) =>
    [...adminCustomerKeys.lists(), query] as const,
};

/**
 * Retrieves a paginated administrative customer listing.
 *
 * @param query - Pagination, search, and status filtering parameters.
 * @returns Customers and pagination metadata.
 */
export async function getAdminCustomers(
  query: AdminCustomersQuery = {},
): Promise<AdminCustomersPage> {
  const params = new URLSearchParams();

  params.set("page", String(query.page ?? 1));
  params.set("limit", String(query.limit ?? ADMIN_CUSTOMERS_PAGE_SIZE));

  const search = query.search?.trim();

  if (search) {
    params.set("search", search);
  }

  if (query.status) {
    params.set("status", query.status);
  }

  const response = await clientApi<
    AdminCustomerApiResponse<AdminCustomersPage>
  >(`/admin/customers?${params.toString()}`);

  return response.data;
}
