import { clientApi } from "@/lib/api/client";

import type {
  CustomerOrder,
  CustomerOrderApiResponse,
  CustomerOrderStatus,
} from "../types/order.types";

/**
 * Pagination metadata returned by the customer orders endpoint.
 */
export interface CustomerOrdersMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/**
 * Data returned inside the customer orders API response.
 */
export interface CustomerOrdersPayload {
  data: CustomerOrder[];
  meta: CustomerOrdersMeta;
}

/**
 * Standard response envelope for the customer orders listing.
 */
export interface CustomerOrdersApiResponse {
  success: boolean;
  data: CustomerOrdersPayload;
  meta: unknown | null;
}

/**
 * Query parameters supported by the customer orders endpoint.
 */
export interface CustomerOrdersQuery {
  page?: number;
  limit?: number;
  status?: CustomerOrderStatus;
}

/**
 * Query keys for customer order requests.
 */
export const customerOrderKeys = {
  all: ["account", "orders"] as const,
  lists: () => [...customerOrderKeys.all, "list"] as const,
  list: (query: CustomerOrdersQuery) =>
    [...customerOrderKeys.lists(), query] as const,
  details: () => [...customerOrderKeys.all, "detail"] as const,
  detail: (orderId: number) =>
    [...customerOrderKeys.details(), orderId] as const,
};

/**
 * Retrieves the authenticated customer's paginated order history.
 *
 * @param query - Pagination and optional status filters.
 * @returns Orders and pagination metadata.
 */
export async function getCustomerOrders(
  query: CustomerOrdersQuery = {},
): Promise<CustomerOrdersPayload> {
  const params = new URLSearchParams();

  if (query.page !== undefined) {
    params.set("page", String(query.page));
  }

  if (query.limit !== undefined) {
    params.set("limit", String(query.limit));
  }

  if (query.status) {
    params.set("status", query.status);
  }

  const search = params.toString();
  const endpoint = search ? `/orders?${search}` : "/orders";

  const response = await clientApi<CustomerOrdersApiResponse>(endpoint);

  return response.data;
}

/**
 * Retrieves one order belonging to the authenticated customer.
 *
 * @param orderId - Order identifier.
 * @returns Requested customer order.
 */
export async function getCustomerOrder(
  orderId: number,
): Promise<CustomerOrder> {
  const response = await clientApi<CustomerOrderApiResponse<CustomerOrder>>(
    `/orders/${orderId}`,
  );

  return response.data;
}
