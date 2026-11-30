import type { ReactNode } from "react";
import {
  Package,
  ClipboardList,
  AlertTriangle,
  PackageCheck,
} from "lucide-react";

/**
 * Displays one inventory statistic card.
 */
function InventoryStatCard({
  title,
  value,
  icon,
}: {
  title: string;
  value: number;
  icon: ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-[#eae9e3] bg-white p-5">
      <div className="flex items-center justify-between gap-3">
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

/**
 * Displays aggregate inventory statistics.
 */
export default function InventoryStats({
  totalRecords,
  totalQuantity,
  reservedQuantity,
  availableQuantity,
}: {
  totalRecords: number;
  totalQuantity: number;
  reservedQuantity: number;
  availableQuantity: number;
}) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <InventoryStatCard
        title="رکوردهای موجودی"
        value={totalRecords}
        icon={<Package size={20} />}
      />

      <InventoryStatCard
        title="مجموع موجودی فیزیکی"
        value={totalQuantity}
        icon={<ClipboardList size={20} />}
      />

      <InventoryStatCard
        title="موجودی رزروشده"
        value={reservedQuantity}
        icon={<AlertTriangle size={20} />}
      />

      <InventoryStatCard
        title="موجودی قابل عرضه"
        value={availableQuantity}
        icon={<PackageCheck size={20} />}
      />
    </div>
  );
}
