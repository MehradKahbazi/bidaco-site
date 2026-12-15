import type { InventoryReconciliationStatus } from "../../types/inventory-reconciliation.types";

/**
 * Persian labels for reconciliation statuses.
 */
export const RECONCILIATION_STATUS_LABELS: Record<
  InventoryReconciliationStatus,
  string
> = {
  CONSISTENT: "سالم",
  CHAIN_MISMATCH: "ناهماهنگی زنجیره گردش",
  CURRENT_STOCK_MISMATCH: "اختلاف موجودی فعلی",
  RESERVED_STOCK_MISMATCH: "اختلاف موجودی رزروشده",
  INVALID_MOVEMENT: "گردش نامعتبر",
  INCOMPLETE_HISTORY: "تاریخچه ناقص",
  MISSING_STOCK: "رکورد موجودی وجود ندارد",
  DELETED_MOVEMENT: "گردش حذف‌شده",
  DELETED_STOCK: "رکورد موجودی حذف‌شده",
};

/**
 * Persian explanations for detected reconciliation issues.
 */
export const RECONCILIATION_ISSUE_DESCRIPTIONS: Record<
  InventoryReconciliationStatus,
  string
> = {
  CONSISTENT: "موجودی فعلی با تاریخچه گردش کالا مطابقت دارد.",
  CHAIN_MISMATCH:
    "موجودی پایان یک گردش با موجودی ابتدای گردش بعدی مطابقت ندارد.",
  CURRENT_STOCK_MISMATCH:
    "موجودی فعلی با موجودی ثبت‌شده در آخرین گردش تفاوت دارد.",
  RESERVED_STOCK_MISMATCH:
    "موجودی رزروشده با محاسبات حاصل از تاریخچه رزرو مطابقت ندارد.",
  INVALID_MOVEMENT:
    "مقادیر قبل، بعد یا مقدار تغییر در یکی از گردش‌ها معتبر نیست.",
  INCOMPLETE_HISTORY: "تاریخچه گردش برای بررسی کامل موجودی کافی نیست.",
  MISSING_STOCK: "برای این تنوع محصول و انبار، رکورد موجودی وجود ندارد.",
  DELETED_MOVEMENT:
    "حداقل یک گردش حذف نرم شده در تاریخچه این موجودی وجود دارد.",
  DELETED_STOCK: "رکورد موجودی حذف نرم شده است.",
};

/**
 * Formats a quantity for Persian users.
 *
 * @param value Quantity value.
 * @returns Formatted quantity or an unavailable marker.
 */
export function formatReconciliationQuantity(value: number | null): string {
  if (value === null) {
    return "—";
  }

  return value.toLocaleString("fa-IR");
}

/**
 * Returns the visual style associated with a reconciliation status.
 *
 * @param status Reconciliation status.
 * @returns Tailwind classes.
 */
export function getReconciliationStatusClassName(
  status: InventoryReconciliationStatus,
): string {
  if (status === "CONSISTENT") {
    return "bg-[#edf4e9] text-[#315b3d]";
  }

  if (status === "INCOMPLETE_HISTORY") {
    return "bg-amber-50 text-amber-700";
  }

  return "bg-red-50 text-red-700";
}
