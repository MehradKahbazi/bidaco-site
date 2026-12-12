/**
 * Account statuses supported by the backend User entity.
 */
export type AdminCustomerStatus = "ACTIVE" | "BLOCKED";

/**
 * Customer data returned by the administrative customer listing.
 */
export interface AdminCustomerApi {
  id: number;
  firstName: string | null;
  lastName: string | null;
  mobile: string | null;
  email: string | null;
  status: AdminCustomerStatus;
  createdAt: string;
  updatedAt: string;
}

/**
 * Pagination metadata returned by the backend.
 */
export interface AdminCustomersPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/**
 * Paginated administrative customer listing.
 */
export interface AdminCustomersPage {
  items: AdminCustomerApi[];
  meta: AdminCustomersPagination;
}

/**
 * Standard API response envelope.
 */
export interface AdminCustomerApiResponse<T> {
  success: boolean;
  data: T;
  meta: unknown | null;
}

/**
 * Query parameters supported by the administrative customer listing.
 */
export interface AdminCustomersQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: AdminCustomerStatus;
}
