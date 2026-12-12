/**
 * Represents a shipping method managed by administrators.
 */
export interface AdminShippingMethod {
  id: number;
  name: string;
  price: string;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Standard API response envelope.
 */
export interface ShippingApiResponse<T> {
  success: boolean;
  data: T;
  meta: unknown | null;
}

/**
 * Payload used to create a shipping method.
 */
export interface CreateShippingMethodPayload {
  name: string;
  price: string;
  active?: boolean;
}

/**
 * Payload used to partially update a shipping method.
 */
export type UpdateShippingMethodPayload = Partial<CreateShippingMethodPayload>;

/**
 * Status filter available in the shipping method listing.
 */
export type ShippingMethodStatusFilter = "all" | "active" | "inactive";
