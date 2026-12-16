"use client";

import { Edit3, Trash2 } from "lucide-react";

import { useAdminPermission } from "@/features/admin/contexts/AdminPermissionsContext";

import type { AdminWarehouse } from "../types/warehouse.types";

interface WarehouseActionsProps {
  warehouse: AdminWarehouse;
  pending: boolean;
  onEdit: (warehouse: AdminWarehouse) => void;
  onToggleStatus: (warehouse: AdminWarehouse) => void;
  onDelete: (warehouse: AdminWarehouse) => void;
  compact?: boolean;
}

/**
 * Renders warehouse actions according to the current user's permissions.
 */
export default function WarehouseActions({
  warehouse,
  pending,
  onEdit,
  onToggleStatus,
  onDelete,
  compact = false,
}: WarehouseActionsProps) {
  const canUpdate = useAdminPermission("warehouses.update");
  const canDelete = useAdminPermission("warehouses.delete");

  if (!canUpdate && !canDelete) {
    return null;
  }

  if (compact) {
    return (
      <div className="flex flex-wrap gap-2 border-t border-[#f0f0eb] pt-3">
        {canUpdate && (
          <>
            <button
              type="button"
              onClick={() => onEdit(warehouse)}
              disabled={pending}
              className="flex items-center gap-1.5 rounded-lg bg-[#f7f8f5] px-3 py-2 text-xs text-gray-600 disabled:opacity-40"
            >
              <Edit3 size={14} />
              ویرایش
            </button>

            <button
              type="button"
              onClick={() => onToggleStatus(warehouse)}
              disabled={pending}
              className="rounded-lg bg-[#f7f8f5] px-3 py-2 text-xs text-gray-600 disabled:opacity-40"
            >
              {warehouse.active ? "غیرفعال‌سازی" : "فعال‌سازی"}
            </button>
          </>
        )}

        {canDelete && (
          <button
            type="button"
            onClick={() => onDelete(warehouse)}
            disabled={pending}
            className="flex items-center gap-1.5 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600 disabled:opacity-40"
          >
            <Trash2 size={14} />
            حذف
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2">
      {canUpdate && (
        <>
          <button
            type="button"
            onClick={() => onEdit(warehouse)}
            disabled={pending}
            title="ویرایش"
            aria-label={`ویرایش ${warehouse.name}`}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-[#edf4e9] hover:text-[#123f35] disabled:opacity-40"
          >
            <Edit3 size={17} />
          </button>

          <button
            type="button"
            onClick={() => onToggleStatus(warehouse)}
            disabled={pending}
            title={warehouse.active ? "غیرفعال‌سازی" : "فعال‌سازی"}
            className="rounded-lg px-2 py-2 text-xs text-gray-500 transition hover:bg-gray-100 disabled:opacity-40"
          >
            {warehouse.active ? "غیرفعال‌سازی" : "فعال‌سازی"}
          </button>
        </>
      )}

      {canDelete && (
        <button
          type="button"
          onClick={() => onDelete(warehouse)}
          disabled={pending}
          title="حذف"
          aria-label={`حذف ${warehouse.name}`}
          className="rounded-lg p-2 text-gray-400 transition hover:bg-red-50 hover:text-red-600 disabled:opacity-40"
        >
          <Trash2 size={17} />
        </button>
      )}
    </div>
  );
}
