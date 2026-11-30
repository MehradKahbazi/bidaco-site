"use client";

import { AlertTriangle, X } from "lucide-react";

import type { AdminWarehouse } from "../types/warehouse.types";

/**
 * Props for the warehouse deletion confirmation.
 */
interface WarehouseDeleteDialogProps {
  warehouse: AdminWarehouse;
  pending: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

/**
 * Confirms deletion of a warehouse.
 */
export default function WarehouseDeleteDialog({
  warehouse,
  pending,
  onClose,
  onConfirm,
}: WarehouseDeleteDialogProps) {
  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !pending) {
          onClose();
        }
      }}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="warehouse-delete-title"
        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <AlertTriangle size={22} />
            </span>

            <div>
              <h2
                id="warehouse-delete-title"
                className="font-bold text-gray-800"
              >
                حذف انبار
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                این عملیات قابل بازگشت نیست.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={pending}
            aria-label="بستن"
            className="rounded-lg p-2 text-gray-400 hover:bg-gray-100 disabled:opacity-40"
          >
            <X size={18} />
          </button>
        </div>

        <p className="mt-5 text-sm leading-7 text-gray-600">
          آیا از حذف انبار «
          <strong className="text-gray-800">{warehouse.name}</strong>» مطمئن
          هستی؟
        </p>

        <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs leading-6 text-amber-800">
          اگر این انبار سابقه موجودی یا گردش کالا داشته باشد، بک‌اند اجازه حذف
          آن را نمی‌دهد. در این حالت باید انبار را غیرفعال کنی.
        </p>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={pending}
            className="flex-1 rounded-xl border border-[#eae9e3] px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 disabled:opacity-50"
          >
            انصراف
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={pending}
            className="flex-1 rounded-xl bg-red-600 px-4 py-3 text-sm font-medium text-white hover:bg-red-700 disabled:cursor-wait disabled:opacity-60"
          >
            {pending ? "در حال حذف..." : "حذف انبار"}
          </button>
        </div>
      </div>
    </div>
  );
}
