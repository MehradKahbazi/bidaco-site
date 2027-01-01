import { Image as ImageIcon } from "lucide-react";
import type { BannerStatsProps } from "./banners-table.types";

/**
 * Renders summary cards for total, active, and scheduled banners.
 *
 * @param props - Banner counts calculated by the parent component.
 * @returns The banner statistics section.
 */
export default function BannerStats({
  total,
  active,
  scheduled,
}: BannerStatsProps) {
  const stats = [
    { label: "کل بنرها", value: total },
    { label: "بنرهای فعال", value: active },
    { label: "زمان‌بندی‌شده", value: scheduled },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
              <ImageIcon size={20} />
            </div>

            <div>
              <p className="text-xs text-gray-500">{stat.label}</p>
              <p className="mt-1 text-xl font-bold text-[#123f35]">
                {stat.value.toLocaleString("fa-IR")}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
