import { ArrowDownToLine, ArrowUpFromLine, RefreshCw } from "lucide-react";

import { useAdminPermission } from "@/features/admin/contexts/AdminPermissionsContext";

import type { InventoryStockActionsProps } from "./inventory-manager.types";

/**
 * Displays stock adjustment actions when the user has permission.
 */
export default function InventoryStockActions({
  stock,
  onIn,
  onOut,
  onAdjust,
}: InventoryStockActionsProps) {
  const canUpdateInventory = useAdminPermission("inventory.update");

  if (!canUpdateInventory) {
    return null;
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={onIn}
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#edf4e9] px-3 py-2 text-xs font-medium text-[#315b3d] hover:bg-[#e1ecd9]"
      >
        <ArrowDownToLine size={15} />
        افزایش
      </button>

      <button
        type="button"
        onClick={onOut}
        disabled={stock.availableQuantity <= 0}
        className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ArrowUpFromLine size={15} />
        کاهش
      </button>

      <button
        type="button"
        onClick={onAdjust}
        className="inline-flex items-center gap-1.5 rounded-lg bg-[#f6f6f1] px-3 py-2 text-xs font-medium text-gray-600 hover:bg-[#eeeee7]"
      >
        <RefreshCw size={14} />
        اصلاح
      </button>
    </div>
  );
}
