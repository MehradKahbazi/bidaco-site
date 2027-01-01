import type { AdminBanner } from "../../types/banner.types";

/** Maps banner placements to their Persian labels. */
export const PLACEMENT_LABELS: Record<AdminBanner["placement"], string> = {
  hero: "بنر اصلی",
  middle: "بخش میانی",
  bottom: "بخش پایینی",
  sidebar: "سایدبار",
};

/** Maps banner statuses to their Persian labels. */
export const STATUS_LABELS: Record<AdminBanner["status"], string> = {
  active: "فعال",
  inactive: "غیرفعال",
  scheduled: "زمان‌بندی‌شده",
};

/** Defines the visual styles associated with each banner status. */
export const STATUS_STYLES: Record<AdminBanner["status"], string> = {
  active: "bg-[#edf4e9] text-[#456b3d]",
  inactive: "bg-gray-100 text-gray-500",
  scheduled: "bg-amber-50 text-amber-700",
};
