/**
 * Supported coupon calculation strategies.
 */
export type CouponType = "PERCENTAGE" | "FIXED";

/**
 * Purchase types eligible for a coupon.
 */
export type CouponApplicability = "RETAIL" | "BULK" | "BOTH";

/**
 * Product assignment returned by the administrative coupon API.
 */
export interface CouponProductAssignment {
  id: number;
  productId: number;
  product?: {
    id: number;
    name: string;
  };
}

/**
 * Category assignment returned by the administrative coupon API.
 */
export interface CouponCategoryAssignment {
  id: number;
  categoryId: number;
  category?: {
    id: number;
    name: string;
  };
}

/**
 * Administrative coupon record returned by the backend.
 */
export interface AdminCoupon {
  id: number;
  code: string;
  type: CouponType;
  applicability: CouponApplicability;
  value: string;
  minOrderAmount: string | null;
  maxDiscountAmount: string | null;
  usageLimit: number | null;
  usedCount: number;
  perUserLimit: number | null;
  startsAt: string | null;
  expiresAt: string | null;
  active: boolean;
  createdAt: string;
  updatedAt: string;
  couponProducts: CouponProductAssignment[];
  couponCategories: CouponCategoryAssignment[];
}

/**
 * Pagination metadata returned by administrative coupon queries.
 */
export interface AdminCouponPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/**
 * Paginated administrative coupon response.
 */
export interface AdminCouponListResult {
  data: AdminCoupon[];
  meta: AdminCouponPagination;
}

/**
 * Filters accepted by the administrative coupon list endpoint.
 */
export interface AdminCouponListParams {
  page?: number;
  limit?: number;
  search?: string;
  type?: CouponType;
  active?: boolean;
}

/**
 * Payload used to create an administrative coupon.
 */
export interface CreateAdminCouponPayload {
  code: string;
  type: CouponType;
  applicability: CouponApplicability;
  value: string;
  minOrderAmount?: string | null;
  maxDiscountAmount?: string | null;
  usageLimit?: number | null;
  perUserLimit?: number | null;
  startsAt?: string | null;
  expiresAt?: string | null;
  active?: boolean;
  productIds?: number[];
  categoryIds?: number[];
}

/**
 * Payload used to update an administrative coupon.
 */
export type UpdateAdminCouponPayload = Partial<CreateAdminCouponPayload>;

/**
 * Standard API response envelope.
 */
export interface CouponApiResponse<T> {
  data: T;
}
