import type { ReactNode } from "react";

type DiscountStatCardProps = {
  title: string;
  value: number;
  icon: ReactNode;
};

/**
 * Displays one coupon statistic.
 *
 * @param props - Statistic title, value and icon.
 * @returns Statistic card.
 */
export default function DiscountStatCard({
  title,
  value,
  icon,
}: DiscountStatCardProps) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">{title}</span>
        <span className="rounded-xl bg-[#edf4e9] p-2 text-[#123f35]">
          {icon}
        </span>
      </div>

      <p className="mt-4 text-2xl font-bold text-[#123f35]">
        {value.toLocaleString("fa-IR")}
      </p>
    </div>
  );
}
