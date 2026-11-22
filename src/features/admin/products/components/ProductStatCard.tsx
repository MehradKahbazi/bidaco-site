type ProductStatCardProps = {
  label: string;
  value: number;
  warning?: boolean;
};

/**
 * Displays a product listing statistic.
 *
 * @param props - Statistic label, value, and optional warning appearance.
 * @returns Summary card.
 */
export default function ProductStatCard({
  label,
  value,
  warning = false,
}: ProductStatCardProps) {
  return (
    <div className="min-w-0 rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
      <p className="text-xs leading-6 text-gray-500 sm:text-sm">{label}</p>

      <p
        className={`mt-3 text-2xl font-black tabular-nums ${
          warning ? "text-amber-600" : "text-[#123f35]"
        }`}
      >
        {value.toLocaleString("fa-IR")}
      </p>
    </div>
  );
}
