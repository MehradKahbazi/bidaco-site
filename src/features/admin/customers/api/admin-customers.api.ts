import { clientApi } from "@/lib/api/client";

import type {
  AdminCustomerApiResponse,
  AdminCustomersPage,
  AdminCustomersQuery,
  AdminCustomerStatus,
} from "../types/admin-customer-api.types";

import type { AdminCustomerDetailApi } from "../types/admin-customer-detail-api.types";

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
  details: () => [...adminCustomerKeys.all, "detail"] as const,
  detail: (customerId: number) =>
    [...adminCustomerKeys.details(), customerId] as const,
};

/**
 * Retrieves a paginated administrative customer listing.
 *
 * @param query Pagination, search, and status filtering parameters.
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

/**
 * Retrieves one customer with addresses and order history.
 *
 * @param customerId Customer identifier.
 * @returns Customer details and purchase statistics.
 */
export async function getAdminCustomer(
  customerId: number,
): Promise<AdminCustomerDetailApi> {
  const response = await clientApi<
    AdminCustomerApiResponse<AdminCustomerDetailApi>
  >(`/admin/customers/${customerId}`);

  return response.data;
}

/**
 * Updates a customer's account status.
 *
 * @param customerId Customer identifier.
 * @param status New account status.
 * @returns Updated customer information.
 */
export async function updateAdminCustomerStatus(
  customerId: number,
  status: AdminCustomerStatus,
) {
  const response = await clientApi<
    AdminCustomerApiResponse<AdminCustomerDetailApi["customer"]>
  >(`/admin/customers/${customerId}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status }),
  });

  return response.data;
}
