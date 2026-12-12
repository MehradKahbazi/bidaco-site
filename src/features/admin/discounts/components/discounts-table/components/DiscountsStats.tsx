import { TicketPercent, CheckCircle2, XCircle, Users } from "lucide-react";

import DiscountStatCard from "./DiscountStatCard";

type DiscountsStatsProps = {
  total: number;
  active: number;
  inactive: number;
  totalUsage: number;
};

/**
 * Displays summary statistics for the current coupon query.
 *
 * @param props - Coupon statistics.
 * @returns Coupon statistics section.
 */
export default function DiscountsStats({
  total,
  active,
  inactive,
  totalUsage,
}: DiscountsStatsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <DiscountStatCard
        title="کل کدهای تخفیف"
        value={total}
        icon={<TicketPercent />}
      />

      <DiscountStatCard
        title="فعال در این صفحه"
        value={active}
        icon={<CheckCircle2 />}
      />

      <DiscountStatCard
        title="مجموع استفاده در این صفحه"
        value={totalUsage}
        icon={<Users />}
      />

      <DiscountStatCard
        title="غیرفعال در این صفحه"
        value={inactive}
        icon={<XCircle />}
      />
    </div>
  );
}
