import type { AdminCoupon } from "../../../types/coupon-api.types";

import type {
  DiscountFormPayload,
  DiscountFormValues,
} from "../types/discount-form.types";

/**
 * Creates initial form values from an optional coupon record.
 *
 * @param coupon - Existing coupon used in edit mode.
 * @returns Form values for the editor.
 */
export function createDiscountFormValues(
  coupon?: AdminCoupon,
): DiscountFormValues {
  if (!coupon) {
    return {
      code: "",
      type: "PERCENTAGE",
      applicability: "BOTH",
      value: "",
      minOrderAmount: "0",
      maxDiscountAmount: "",
      usageLimit: "",
      perUserLimit: "",
      startsAt: "",
      expiresAt: "",
      active: true,
      productIds: [],
      categoryIds: [],
    };
  }

  return {
    code: coupon.code,
    type: coupon.type,
    applicability: coupon.applicability ?? "BOTH",
    value: String(coupon.value),
    minOrderAmount: coupon.minOrderAmount ?? "0",
    maxDiscountAmount: coupon.maxDiscountAmount ?? "",
    usageLimit: coupon.usageLimit === null ? "" : String(coupon.usageLimit),
    perUserLimit:
      coupon.perUserLimit === null ? "" : String(coupon.perUserLimit),
    startsAt: coupon.startsAt?.slice(0, 10) ?? "",
    expiresAt: coupon.expiresAt?.slice(0, 10) ?? "",
    active: coupon.active,
    productIds: (coupon.couponProducts ?? []).map(
      (assignment) => assignment.productId,
    ),
    categoryIds: (coupon.couponCategories ?? []).map(
      (assignment) => assignment.categoryId,
    ),
  };
}

/**
 * Converts a date input value into an ISO start-of-day timestamp.
 *
 * @param value - Date input value.
 * @returns ISO timestamp or null when empty.
 */
function toStartOfDay(value: string): string | null {
  return value ? `${value}T00:00:00.000Z` : null;
}

/**
 * Converts a date input value into an ISO end-of-day timestamp.
 *
 * @param value - Date input value.
 * @returns ISO timestamp or null when empty.
 */
function toEndOfDay(value: string): string | null {
  return value ? `${value}T23:59:59.999Z` : null;
}

/**
 * Converts form values into the backend coupon payload.
 *
 * @param values - Current form values.
 * @returns Valid API payload structure.
 */
export function toDiscountFormPayload(
  values: DiscountFormValues,
): DiscountFormPayload {
  return {
    code: values.code.trim().toUpperCase(),
    type: values.type,
    applicability: values.applicability,
    value: values.value.trim(),
    minOrderAmount: values.minOrderAmount.trim() || "0",
    maxDiscountAmount:
      values.type === "PERCENTAGE" && values.maxDiscountAmount.trim()
        ? values.maxDiscountAmount.trim()
        : null,
    usageLimit: values.usageLimit.trim() ? Number(values.usageLimit) : null,
    perUserLimit: values.perUserLimit.trim()
      ? Number(values.perUserLimit)
      : null,
    startsAt: toStartOfDay(values.startsAt),
    expiresAt: toEndOfDay(values.expiresAt),
    active: values.active,
    productIds: values.productIds,
    categoryIds: values.categoryIds,
  };
}

/**
 * Validates coupon form values before sending them to the API.
 *
 * @param values - Current form values.
 * @returns Validation message or null when valid.
 */
export function validateDiscountForm(
  values: DiscountFormValues,
): string | null {
  const code = values.code.trim().toUpperCase();
  const amount = Number(values.value);
  const minOrder = Number(values.minOrderAmount);
  const maxDiscount = Number(values.maxDiscountAmount);
  const usageLimit = Number(values.usageLimit);
  const perUserLimit = Number(values.perUserLimit);

  if (!code) {
    return "کد تخفیف را وارد کنید.";
  }

  if (!/^[A-Z0-9_-]+$/.test(code)) {
    return "کد تخفیف فقط می‌تواند شامل حروف انگلیسی، عدد، خط تیره و زیرخط باشد.";
  }

  if (!["RETAIL", "BULK", "BOTH"].includes(values.applicability)) {
    return "نوع خرید مجاز برای کوپن معتبر نیست.";
  }

  if (
    !Number.isInteger(amount) ||
    amount <= 0 ||
    (values.type === "PERCENTAGE" && amount > 100)
  ) {
    return values.type === "PERCENTAGE"
      ? "درصد تخفیف باید عددی صحیح بین ۱ تا ۱۰۰ باشد."
      : "مبلغ تخفیف باید یک عدد صحیح بیشتر از صفر باشد.";
  }

  if (!Number.isInteger(minOrder) || minOrder < 0) {
    return "حداقل مبلغ سفارش معتبر نیست.";
  }

  if (
    values.type === "PERCENTAGE" &&
    values.maxDiscountAmount.trim() &&
    (!Number.isInteger(maxDiscount) || maxDiscount <= 0)
  ) {
    return "سقف تخفیف باید یک عدد صحیح بیشتر از صفر باشد.";
  }

  if (
    values.usageLimit.trim() &&
    (!Number.isInteger(usageLimit) || usageLimit <= 0)
  ) {
    return "محدودیت کل استفاده باید عددی صحیح و بیشتر از صفر باشد.";
  }

  if (
    values.perUserLimit.trim() &&
    (!Number.isInteger(perUserLimit) || perUserLimit <= 0)
  ) {
    return "محدودیت استفاده هر مشتری باید عددی صحیح و بیشتر از صفر باشد.";
  }

  if (!values.startsAt || !values.expiresAt) {
    return "تاریخ شروع و پایان اعتبار را مشخص کنید.";
  }

  if (values.startsAt > values.expiresAt) {
    return "تاریخ پایان باید بعد از تاریخ شروع باشد.";
  }

  return null;
}
