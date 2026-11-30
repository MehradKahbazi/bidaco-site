"use client";

import { useState } from "react";
import { X } from "lucide-react";

import type {
  AdminWarehouse,
  CreateWarehousePayload,
} from "../types/warehouse.types";

/**
 * Props for the warehouse form dialog.
 */
interface WarehouseFormDialogProps {
  warehouse: AdminWarehouse | null;
  pending: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateWarehousePayload) => Promise<void>;
}

/**
 * Creates or edits a warehouse.
 */
export default function WarehouseFormDialog({
  warehouse,
  pending,
  onClose,
  onSubmit,
}: WarehouseFormDialogProps) {
  const [name, setName] = useState(warehouse?.name ?? "");
  const [code, setCode] = useState(warehouse?.code ?? "");
  const [active, setActive] = useState(warehouse?.active ?? true);
  const [formError, setFormError] = useState("");

  const isEditing = Boolean(warehouse);

  /**
   * Validates and submits warehouse information.
   */
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedName = name.trim();
    const normalizedCode = code.trim().toUpperCase();

    if (!normalizedName) {
      setFormError("نام انبار را وارد کن.");
      return;
    }

    if (!normalizedCode) {
      setFormError("کد انبار را وارد کن.");
      return;
    }

    if (normalizedName.length > 150 || normalizedCode.length > 50) {
      setFormError("طول نام یا کد انبار بیشتر از حد مجاز است.");
      return;
    }

    setFormError("");

    await onSubmit({
      name: normalizedName,
      code: normalizedCode,
      active,
    });
  }

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !pending) {
          onClose();
        }
      }}
    >
      <form
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="warehouse-form-title"
        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl sm:p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <h2 id="warehouse-form-title" className="font-bold text-gray-800">
            {isEditing ? "ویرایش انبار" : "ایجاد انبار جدید"}
          </h2>

          <button
            type="button"
            onClick={onClose}
            disabled={pending}
            aria-label="بستن"
            className="flex size-9 items-center justify-center rounded-lg text-gray-400 hover:bg-gray-100 disabled:opacity-40"
          >
            <X size={19} />
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="warehouse-name"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              نام انبار
            </label>

            <input
              id="warehouse-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={150}
              required
              autoFocus
              placeholder="مثلاً انبار مرکزی"
              className="min-h-11 w-full rounded-xl border border-[#eae9e3] px-3 text-sm outline-none transition focus:border-[#78936e]"
            />
          </div>

          <div>
            <label
              htmlFor="warehouse-code"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              کد انبار
            </label>

            <input
              id="warehouse-code"
              value={code}
              onChange={(event) => setCode(event.target.value.toUpperCase())}
              maxLength={50}
              required
              dir="ltr"
              placeholder="MAIN-001"
              className="min-h-11 w-full rounded-xl border border-[#eae9e3] px-3 text-left text-sm uppercase outline-none transition focus:border-[#78936e]"
            />

            <p className="mt-1 text-xs text-gray-400">
              کد باید در تمام انبارها یکتا باشد.
            </p>
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-[#f7f8f5] p-3">
            <input
              type="checkbox"
              checked={active}
              onChange={(event) => setActive(event.target.checked)}
              className="size-4 accent-[#123f35]"
            />

            <span className="text-sm text-gray-700">انبار فعال باشد</span>
          </label>
        </div>

        {formError && (
          <p role="alert" className="mt-4 text-sm text-red-500">
            {formError}
          </p>
        )}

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
            type="submit"
            disabled={pending}
            className="flex-1 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white hover:bg-[#1b5548] disabled:cursor-wait disabled:opacity-60"
          >
            {pending
              ? "در حال ذخیره..."
              : isEditing
                ? "ذخیره تغییرات"
                : "ایجاد انبار"}
          </button>
        </div>
      </form>
    </div>
  );
}
