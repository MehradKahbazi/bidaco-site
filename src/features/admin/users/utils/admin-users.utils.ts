import type { AdminUser } from "../types/admin-users.types";

export const roleLabels = {
  CUSTOMER: "مشتری",
  STAFF: "کارمند",
  ADMIN: "مدیر",
} as const;

export const permissionGroupLabels: Record<string, string> = {
  products: "محصولات",
  categories: "دسته‌بندی‌ها",
  brands: "برندها",
  attributes: "ویژگی‌ها",
  inventory: "موجودی انبار",
  warehouses: "انبارها",
  orders: "سفارش‌ها",
  "bulk-order-requests": "درخواست‌های خرید عمده",
  payments: "پرداخت‌ها",
  shipping: "ارسال",
  discounts: "تخفیف‌ها",
  catalogs: "کاتالوگ‌ها",
  blog: "وبلاگ",
  pages: "صفحات",
  reviews: "نظرات",
  media: "رسانه",
  seo: "بهینه‌سازی موتور جستجو",
};

export const permissionActionLabels: Record<string, string> = {
  read: "مشاهده",
  create: "ایجاد",
  update: "ویرایش",
  delete: "حذف",
  cancel: "لغو",
  publish: "انتشار",
};

/**
 * Returns a user's full name.
 *
 * @param user - User whose name should be displayed.
 * @returns Full name or fallback text.
 */
export function getUserName(user: AdminUser): string {
  const name = [user.firstName, user.lastName].filter(Boolean).join(" ").trim();

  return name || "بدون نام";
}

/**
 * Formats a date using the Persian locale.
 *
 * @param value - Date string returned by the backend.
 * @returns Localized date or fallback text.
 */
export function formatAdminDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "نامشخص";
  }

  return new Intl.DateTimeFormat("fa-IR", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
}
