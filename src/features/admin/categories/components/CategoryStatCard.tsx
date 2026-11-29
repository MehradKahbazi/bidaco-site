import type { CategoryStatCardProps } from "../types/category-list.types";

/**
 * Displays a single category statistics card.
 */
export default function CategoryStatCard({
  title,
  value,
  icon,
}: CategoryStatCardProps) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-500">{title}</span>

        <span className="flex size-10 items-center justify-center rounded-xl bg-[#edf4e9] text-[#315b3d]">
          {icon}
        </span>
      </div>

      <p className="mt-4 text-2xl font-bold text-[#123f35]">
        {value.toLocaleString("fa-IR")}
      </p>
    </div>
  );
}
