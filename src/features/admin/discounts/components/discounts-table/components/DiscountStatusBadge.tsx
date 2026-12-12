import type { CouponDisplayStatus } from "../utils/discounts-table.utils";

type DiscountStatusBadgeProps = {
  status: CouponDisplayStatus;
};

const statusLabels: Record<CouponDisplayStatus, string> = {
  active: "فعال",
  inactive: "غیرفعال",
  expired: "منقضی شده",
  upcoming: "شروع نشده",
  exhausted: "سقف استفاده تکمیل",
};

const statusStyles: Record<CouponDisplayStatus, string> = {
  active: "bg-green-50 text-green-700",
  inactive: "bg-gray-100 text-gray-600",
  expired: "bg-red-50 text-red-600",
  upcoming: "bg-blue-50 text-blue-700",
  exhausted: "bg-amber-50 text-amber-700",
};

/**
 * Displays a coupon status badge.
 *
 * @param props - Derived coupon status.
 * @returns Styled status badge.
 */
export default function DiscountStatusBadge({
  status,
}: DiscountStatusBadgeProps) {
  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium ${statusStyles[status]}`}
    >
      {statusLabels[status]}
    </span>
  );
}
