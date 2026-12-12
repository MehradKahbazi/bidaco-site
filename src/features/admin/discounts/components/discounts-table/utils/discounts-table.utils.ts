import type { AdminCoupon } from "../../../types/coupon-api.types";

export type CouponDisplayStatus =
  | "active"
  | "inactive"
  | "expired"
  | "upcoming"
  | "exhausted";

export type CouponStatusFilter = "all" | "active" | "inactive";

/**
 * Formats a numeric amount as a Persian toman price.
 *
 * @param value - Amount received from the API.
 * @returns Formatted price.
 */
export function formatCouponPrice(value: string | number | null): string {
  const amount = Number(value ?? 0);

  return `${amount.toLocaleString("fa-IR")} تومان`;
}

/**
 * Formats an optional coupon date using the Persian calendar.
 *
 * @param value - ISO date value.
 * @returns Formatted date or an unavailable marker.
 */
export function formatCouponDate(value: string | null): string {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return new Intl.DateTimeFormat("fa-IR").format(date);
}

/**
 * Determines the current display status of a coupon.
 *
 * @param coupon - Coupon record.
 * @returns Derived coupon status.
 */
export function getCouponDisplayStatus(
  coupon: AdminCoupon,
): CouponDisplayStatus {
  if (!coupon.active) return "inactive";

  const now = new Date();
  const startsAt = coupon.startsAt ? new Date(coupon.startsAt) : null;
  const expiresAt = coupon.expiresAt ? new Date(coupon.expiresAt) : null;

  if (startsAt && startsAt.getTime() > now.getTime()) {
    return "upcoming";
  }

  if (expiresAt && expiresAt.getTime() < now.getTime()) {
    return "expired";
  }

  if (coupon.usageLimit !== null && coupon.usedCount >= coupon.usageLimit) {
    return "exhausted";
  }

  return "active";
}

/**
 * Formats a coupon discount value according to its calculation type.
 *
 * @param coupon - Coupon record.
 * @returns Formatted discount value.
 */
export function formatCouponDiscount(coupon: AdminCoupon): string {
  const value = Number(coupon.value);

  if (coupon.type === "PERCENTAGE") {
    return `${value.toLocaleString("fa-IR")}٪`;
  }

  return formatCouponPrice(coupon.value);
}

/**
 * Checks whether a coupon matches the selected API-supported active filter.
 *
 * @param coupon - Coupon record.
 * @param status - Selected active-state filter.
 * @returns Whether the coupon matches the filter.
 */
export function matchesCouponStatus(
  coupon: AdminCoupon,
  status: CouponStatusFilter,
): boolean {
  if (status === "all") return true;

  return coupon.active === (status === "active");
}
