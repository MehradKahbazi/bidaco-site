import { Building2, CheckCircle2, CircleSlash } from "lucide-react";

import type { AdminWarehouse } from "../types/warehouse.types";

/**
 * Displays warehouse statistics.
 */
export default function WarehouseStatistics({
  warehouses,
}: {
  warehouses: AdminWarehouse[];
}) {
  const activeCount = warehouses.filter((item) => item.active).length;
  const inactiveCount = warehouses.length - activeCount;

  const cards = [
    {
      label: "همه انبارها",
      value: warehouses.length,
      icon: Building2,
    },
    {
      label: "انبارهای فعال",
      value: activeCount,
      icon: CheckCircle2,
    },
    {
      label: "انبارهای غیرفعال",
      value: inactiveCount,
      icon: CircleSlash,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.label}
            className="rounded-2xl border border-[#eae9e3] bg-white p-4"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500">{card.label}</p>
              <Icon size={19} className="text-[#78936e]" />
            </div>

            <p className="mt-3 text-2xl font-bold text-[#123f35]">
              {card.value.toLocaleString("fa-IR")}
            </p>
          </div>
        );
      })}
    </div>
  );
}
