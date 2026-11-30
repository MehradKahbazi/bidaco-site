/**
 * Displays the active state of a warehouse.
 */
export default function WarehouseStatus({ active }: { active: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
        active ? "bg-[#edf4e9] text-[#315b3d]" : "bg-gray-100 text-gray-500"
      }`}
    >
      <span
        className={`size-1.5 rounded-full ${
          active ? "bg-green-600" : "bg-gray-400"
        }`}
      />

      {active ? "فعال" : "غیرفعال"}
    </span>
  );
}
