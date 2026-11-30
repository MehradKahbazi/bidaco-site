"use client";

import type { AdminWarehouse } from "../types/warehouse.types";

import WarehouseActions from "./WarehouseActions";
import WarehouseStatus from "./WarehouseStatus";

interface WarehouseMobileListProps {
  warehouses: AdminWarehouse[];
  pending: boolean;
  onEdit: (warehouse: AdminWarehouse) => void;
  onToggleStatus: (warehouse: AdminWarehouse) => void;
  onDelete: (warehouse: AdminWarehouse) => void;
}

/**
 * Renders warehouses as cards on mobile screens.
 */
export default function WarehouseMobileList({
  warehouses,
  pending,
  onEdit,
  onToggleStatus,
  onDelete,
}: WarehouseMobileListProps) {
  return (
    <div className="space-y-3 p-3 md:hidden">
      {warehouses.map((warehouse) => (
        <div
          key={warehouse.id}
          className="rounded-xl border border-[#eae9e3] p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold text-gray-800">{warehouse.name}</p>

              <p dir="ltr" className="mt-1 text-right text-xs text-gray-400">
                {warehouse.code}
              </p>
            </div>

            <WarehouseStatus active={warehouse.active} />
          </div>

          <p className="mt-3 text-xs text-gray-400">
            شناسه: {warehouse.id.toLocaleString("fa-IR")}
          </p>

          <div className="mt-3">
            <WarehouseActions
              warehouse={warehouse}
              pending={pending}
              onEdit={onEdit}
              onToggleStatus={onToggleStatus}
              onDelete={onDelete}
              compact
            />
          </div>
        </div>
      ))}
    </div>
  );
}
