import type {
  AdminCoupon,
  CouponType,
  CreateAdminCouponPayload,
} from "../../../types/coupon-api.types";

export type DiscountFormMode = "create" | "edit";

export type DiscountFormValues = {
  code: string;
  type: CouponType;
  value: string;
  minOrderAmount: string;
  maxDiscountAmount: string;
  usageLimit: string;
  perUserLimit: string;
  startsAt: string;
  expiresAt: string;
  active: boolean;
  productIds: number[];
  categoryIds: number[];
};

export type DiscountFormPayload = CreateAdminCouponPayload;

export type DiscountFormInitialData = AdminCoupon;
