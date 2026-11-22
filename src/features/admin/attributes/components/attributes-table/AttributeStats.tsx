import { SlidersHorizontal } from "lucide-react";

/**
 * Represents a single attribute statistics card.
 */
type StatCardProps = {
  /** Label displayed above the statistic. */
  title: string;
  /** Numeric value displayed by the card. */
  value: number;
};

/**
 * Renders an individual attribute statistics card.
 *
 * @param props - Card title and numeric value.
 * @returns A statistics card.
 */
function StatCard({ title, value }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm text-gray-500">{title}</span>
        <span className="flex size-10 items-center justify-center rounded-xl bg-[#edf4e9] text-[#315b3d]">
          <SlidersHorizontal size={19} />
        </span>
      </div>

      <p className="mt-4 text-2xl font-bold text-[#123f35]">
        {value.toLocaleString("fa-IR")}
      </p>
    </div>
  );
}

/**
 * Props accepted by the attribute statistics section.
 */
type AttributeStatsProps = {
  /** Total number of attributes. */
  total: number;
  /** Number of active attributes. */
  active: number;
  /** Number of filterable attributes. */
  filterable: number;
};

/**
 * Renders summary statistics for the attributes collection.
 *
 * @param props - Total, active, and filterable attribute counts.
 * @returns The attribute statistics section.
 */
export default function AttributeStats({
  total,
  active,
  filterable,
}: AttributeStatsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <StatCard title="کل ویژگی‌ها" value={total} />
      <StatCard title="ویژگی‌های فعال" value={active} />
      <StatCard title="قابل استفاده در فیلتر" value={filterable} />
    </div>
  );
}
