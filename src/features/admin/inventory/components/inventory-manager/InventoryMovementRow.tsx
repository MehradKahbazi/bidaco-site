import { History } from "lucide-react";

import { INVENTORY_MOVEMENT_LABELS } from "./inventory-manager.constants";
import {
  formatInventoryDate,
  getMovementProductName,
} from "./inventory-manager.utils";

import type { InventoryMovementRowProps } from "./inventory-manager.types";

/**
 * Displays one inventory movement history record.
 */
export default function InventoryMovementRow({
  movement,
}: InventoryMovementRowProps) {
  return (
    <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <div className="flex min-w-0 items-start gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#f6f6f1] text-[#315b3d]">
          <History size={18} />
        </span>

        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-gray-800">
            {getMovementProductName(movement)}
          </p>

          <p dir="ltr" className="mt-1 text-right text-xs text-gray-400">
            {movement.variant.sku}
          </p>

          <p className="mt-1 text-xs text-gray-400">
            {movement.warehouse.name} ·{" "}
            {INVENTORY_MOVEMENT_LABELS[movement.type]}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
        <span>
          <span className="text-gray-400">قبل: </span>
          <strong>{movement.beforeQuantity.toLocaleString("fa-IR")}</strong>
        </span>

        <span>
          <span className="text-gray-400">بعد: </span>
          <strong>{movement.afterQuantity.toLocaleString("fa-IR")}</strong>
        </span>

        <span>
          <span className="text-gray-400">تغییر: </span>
          <strong className="text-[#123f35]">
            {movement.quantity.toLocaleString("fa-IR")}
          </strong>
        </span>

        <span className="text-gray-400">
          {formatInventoryDate(movement.createdAt)}
        </span>
      </div>

      {movement.reason && (
        <p className="text-xs text-gray-500 sm:max-w-48 sm:text-left">
          {movement.reason}
        </p>
      )}
    </div>
  );
}
