export type DiscountType = "percentage" | "fixed";

export type DiscountStatus = "active" | "inactive";

export type AdminDiscount = {
  id: string;
  code: string;
  title: string;
  type: DiscountType;
  value: number;
  minOrderAmount: number;
  maxDiscountAmount?: number;
  usageLimit?: number;
  usedCount: number;
  startDate: string;
  endDate: string;
  status: DiscountStatus;
  createdAt: string;
};
