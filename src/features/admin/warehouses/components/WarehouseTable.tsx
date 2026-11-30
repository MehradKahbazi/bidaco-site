"use client";

import type { AdminWarehouse } from "../types/warehouse.types";

import WarehouseActions from "./WarehouseActions";
import WarehouseStatus from "./WarehouseStatus";

interface WarehouseTableProps {
  warehouses: AdminWarehouse[];
  pending: boolean;
  onEdit: (warehouse: AdminWarehouse) => void;
  onToggleStatus: (warehouse: AdminWarehouse) => void;
  onDelete: (warehouse: AdminWarehouse) => void;
}

/**
 * Renders warehouses in a desktop table.
 */
export default function WarehouseTable({
  warehouses,
  pending,
  onEdit,
  onToggleStatus,
  onDelete,
}: WarehouseTableProps) {
  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full min-w-[700px] text-right">
        <thead className="bg-[#fafbf8] text-xs text-gray-500">
          <tr>
            <th className="px-5 py-4 font-medium">نام انبار</th>
            <th className="px-5 py-4 font-medium">کد</th>
            <th className="px-5 py-4 font-medium">شناسه</th>
            <th className="px-5 py-4 font-medium">وضعیت</th>
            <th className="px-5 py-4 font-medium">عملیات</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-[#f0f0eb]">
          {warehouses.map((warehouse) => (
            <tr key={warehouse.id} className="transition hover:bg-[#fcfcfa]">
              <td className="px-5 py-4 text-sm font-medium text-gray-800">
                {warehouse.name}
              </td>

              <td
                dir="ltr"
                className="px-5 py-4 text-right text-sm text-gray-500"
              >
                {warehouse.code}
              </td>

              <td className="px-5 py-4 text-sm text-gray-500">
                {warehouse.id.toLocaleString("fa-IR")}
              </td>

              <td className="px-5 py-4">
                <WarehouseStatus active={warehouse.active} />
              </td>

              <td className="px-5 py-4">
                <WarehouseActions
                  warehouse={warehouse}
                  pending={pending}
                  onEdit={onEdit}
                  onToggleStatus={onToggleStatus}
                  onDelete={onDelete}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
