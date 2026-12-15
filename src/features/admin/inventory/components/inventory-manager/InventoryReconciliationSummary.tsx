import { AlertTriangle, CheckCircle2, ClipboardList } from "lucide-react";

import type { InventoryReconciliationSummary as SummaryData } from "../../types/inventory-reconciliation.types";

import { formatReconciliationQuantity } from "./inventory-reconciliation.constants";

/**
 * Props for the reconciliation summary component.
 */
interface InventoryReconciliationSummaryProps {
  summary?: SummaryData;
}

/**
 * Displays aggregate inventory reconciliation statistics.
 */
export default function InventoryReconciliationSummary({
  summary,
}: InventoryReconciliationSummaryProps) {
  const total = summary?.total ?? 0;
  const consistent = summary?.byStatus.CONSISTENT ?? 0;
  const issues = total - consistent;

  const cards = [
    {
      label: "کل رکوردهای بررسی‌شده",
      value: total,
      icon: ClipboardList,
      className: "text-gray-800",
    },
    {
      label: "رکوردهای سالم",
      value: consistent,
      icon: CheckCircle2,
      className: "text-[#315b3d]",
    },
    {
      label: "رکوردهای نیازمند بررسی",
      value: issues,
      icon: AlertTriangle,
      className: "text-red-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.label}
            className="rounded-xl border border-[#eae9e3] p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs text-gray-500">{card.label}</p>

              <Icon size={17} className={card.className} />
            </div>

            <p className={`mt-2 text-xl font-bold ${card.className}`}>
              {formatReconciliationQuantity(card.value)}
            </p>
          </div>
        );
      })}
    </div>
  );
}
