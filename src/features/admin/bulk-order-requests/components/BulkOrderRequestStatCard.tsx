/**
 * Displays one bulk order request summary statistic.
 *
 * @param props - Statistic title, value, and description.
 * @returns Summary statistic card.
 */
export default function BulkOrderRequestStatCard({
  title,
  value,
  description,
}: {
  title: string;
  value: number;
  description: string;
}) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
      <p className="text-sm text-gray-500">{title}</p>
      <p className="mt-2 text-2xl font-bold text-[#123f35]">
        {value.toLocaleString("fa-IR")}
      </p>
      <p className="mt-1 text-xs text-gray-400">{description}</p>
    </div>
  );
}
