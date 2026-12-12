import { clientApi } from "@/lib/api/client";

import type {
  AdminOrderApi,
  AdminOrderApiResponse,
  AdminOrderStatus,
} from "../types/admin-order-api.types";

/**
 * Query parameters supported by the administrative orders endpoint.
 */
export interface AdminOrdersQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: AdminOrderStatus;
  fromDate?: string;
  toDate?: string;
}

/**
 * Pagination metadata returned by the backend.
 */
export interface AdminOrdersMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/**
 * Paginated administrative orders response data.
 */
export interface AdminOrdersPage {
  items: AdminOrderApi[];
  meta: AdminOrdersMeta;
}

/**
 * Query keys for administrative order requests.
 */
export const adminOrderKeys = {
  all: ["admin", "orders"] as const,
  lists: () => [...adminOrderKeys.all, "list"] as const,
  list: (query: AdminOrdersQuery) =>
    [...adminOrderKeys.lists(), query] as const,
  details: () => [...adminOrderKeys.all, "detail"] as const,
  detail: (orderId: number) => [...adminOrderKeys.details(), orderId] as const,
};

/**
 * Retrieves the paginated administrative order listing.
 *
 * @param query - Pagination and filtering parameters.
 * @returns Orders and pagination metadata.
 */
export async function getAdminOrders(
  query: AdminOrdersQuery = {},
): Promise<AdminOrdersPage> {
  const params = new URLSearchParams();

  if (query.page !== undefined) params.set("page", String(query.page));
  if (query.limit !== undefined) params.set("limit", String(query.limit));
  const normalizedSearch = query.search?.trim();

  if (normalizedSearch) {
    params.set("search", normalizedSearch);
  }

  if (query.status) params.set("status", query.status);
  if (query.fromDate) params.set("fromDate", query.fromDate);
  if (query.toDate) params.set("toDate", query.toDate);

  const search = params.toString();
  const endpoint = search ? `/admin/orders?${search}` : "/admin/orders";

  const response =
    await clientApi<AdminOrderApiResponse<AdminOrdersPage>>(endpoint);

  return response.data;
}

/**
 * Retrieves one administrative order with its customer, items,
 * and delivery address snapshot.
 *
 * @param orderId - Order identifier.
 * @returns Requested order.
 */
export async function getAdminOrder(orderId: number): Promise<AdminOrderApi> {
  const response = await clientApi<AdminOrderApiResponse<AdminOrderApi>>(
    `/admin/orders/${orderId}`,
  );

  return response.data;
}

/**
 * Advances an order to its requested status and optionally records
 * the carrier tracking number.
 *
 * @param orderId - Order identifier.
 * @param status - Requested target status.
 * @param trackingNumber - Optional shipment tracking number.
 * @returns Updated order.
 */
export async function updateAdminOrderStatus(
  orderId: number,
  status: AdminOrderStatus,
  trackingNumber?: string,
): Promise<AdminOrderApi> {
  const response = await clientApi<AdminOrderApiResponse<AdminOrderApi>>(
    `/admin/orders/${orderId}/status`,
    {
      method: "PATCH",
      body: JSON.stringify({
        status,
        ...(trackingNumber ? { trackingNumber } : {}),
      }),
    },
  );

  return response.data;
}

/**
 * Cancels a pending order.
 *
 * @param orderId - Order identifier.
 * @returns Canceled order.
 */
export async function cancelAdminOrder(
  orderId: number,
): Promise<AdminOrderApi> {
  const response = await clientApi<AdminOrderApiResponse<AdminOrderApi>>(
    `/admin/orders/${orderId}/cancel`,
    {
      method: "PATCH",
    },
  );

  return response.data;
}
