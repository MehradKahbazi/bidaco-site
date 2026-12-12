import { clientApi } from "@/lib/api/client";

import type {
  AdminCoupon,
  AdminCouponListParams,
  AdminCouponListResult,
  CouponApiResponse,
  CreateAdminCouponPayload,
  UpdateAdminCouponPayload,
} from "../types/coupon-api.types";

/**
 * Query keys used by administrative coupon queries.
 */
export const adminCouponKeys = {
  all: ["admin", "discounts"] as const,
  lists: () => [...adminCouponKeys.all, "list"] as const,
  list: (params: AdminCouponListParams) =>
    [...adminCouponKeys.lists(), params] as const,
  details: () => [...adminCouponKeys.all, "detail"] as const,
  detail: (id: number) => [...adminCouponKeys.details(), id] as const,
};

/**
 * Builds query parameters for the administrative coupon endpoint.
 *
 * @param params - Optional pagination and filtering parameters.
 * @returns Encoded URL query string.
 */
function buildCouponQuery(params: AdminCouponListParams): string {
  const searchParams = new URLSearchParams();

  if (params.page !== undefined) {
    searchParams.set("page", String(params.page));
  }

  if (params.limit !== undefined) {
    searchParams.set("limit", String(params.limit));
  }

  if (params.search?.trim()) {
    searchParams.set("search", params.search.trim());
  }

  if (params.type) {
    searchParams.set("type", params.type);
  }

  if (params.active !== undefined) {
    searchParams.set("active", String(params.active));
  }

  const query = searchParams.toString();

  return query ? `?${query}` : "";
}

/**
 * Retrieves a paginated list of administrative coupons.
 *
 * @param params - Pagination and filtering parameters.
 * @returns Coupon records and pagination metadata.
 */
export async function getAdminCoupons(
  params: AdminCouponListParams = {},
): Promise<AdminCouponListResult> {
  const response = await clientApi<CouponApiResponse<AdminCouponListResult>>(
    `/admin/discounts${buildCouponQuery(params)}`,
  );

  return response.data;
}

/**
 * Retrieves one coupon with its product and category assignments.
 *
 * @param couponId - Coupon database identifier.
 * @returns The requested coupon.
 */
export async function getAdminCoupon(couponId: number): Promise<AdminCoupon> {
  const response = await clientApi<CouponApiResponse<AdminCoupon>>(
    `/admin/discounts/${couponId}`,
  );

  return response.data;
}

/**
 * Creates a new administrative coupon.
 *
 * @param payload - Coupon configuration and optional assignments.
 * @returns The created coupon.
 */
export async function createAdminCoupon(
  payload: CreateAdminCouponPayload,
): Promise<AdminCoupon> {
  const response = await clientApi<CouponApiResponse<AdminCoupon>>(
    "/admin/discounts",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Updates an existing administrative coupon.
 *
 * @param couponId - Coupon database identifier.
 * @param payload - Coupon fields to update.
 * @returns The updated coupon.
 */
export async function updateAdminCoupon(
  couponId: number,
  payload: UpdateAdminCouponPayload,
): Promise<AdminCoupon> {
  const response = await clientApi<CouponApiResponse<AdminCoupon>>(
    `/admin/discounts/${couponId}`,
    {
      method: "PATCH",
      body: JSON.stringify(payload),
    },
  );

  return response.data;
}

/**
 * Soft-deletes an administrative coupon.
 *
 * @param couponId - Coupon database identifier.
 * @returns Deletion confirmation.
 */
export async function deleteAdminCoupon(
  couponId: number,
): Promise<{ id: number; deleted: true }> {
  const response = await clientApi<
    CouponApiResponse<{ id: number; deleted: true }>
  >(`/admin/discounts/${couponId}`, {
    method: "DELETE",
  });

  return response.data;
}
