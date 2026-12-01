"use client";

import { useState } from "react";
import { X } from "lucide-react";

import type { InventoryAdjustmentDialogProps } from "./inventory-manager.types";
import { INVENTORY_INPUT_CLASS } from "./inventory-manager.constants";
import { getInventoryProductName } from "./inventory-manager.utils";

/**
 * Displays the manual inventory adjustment dialog.
 */
export default function InventoryAdjustmentDialog({
  stock,
  mode,
  pending,
  error,
  onClose,
  onSubmit,
}: InventoryAdjustmentDialogProps) {
  const [quantity, setQuantity] = useState("");
  const [reason, setReason] = useState("");
  const [formError, setFormError] = useState("");

  /**
   * Validates the form and submits the requested quantity change.
   */
  async function handleSubmit() {
    const parsedQuantity = Number(quantity);

    if (!Number.isInteger(parsedQuantity) || parsedQuantity === 0) {
      setFormError("مقدار تغییر باید یک عدد صحیح و غیرصفر باشد.");
      return;
    }

    if (mode !== "adjustment" && parsedQuantity < 0) {
      setFormError("در این حالت فقط عدد مثبت وارد کن.");
      return;
    }

    if (!reason.trim()) {
      setFormError("توضیحات عملیات را وارد کن.");
      return;
    }

    setFormError("");

    const signedQuantity = mode === "out" ? -parsedQuantity : parsedQuantity;

    await onSubmit({
      quantity: signedQuantity,
      reason: reason.trim(),
    });
  }

  const title =
    mode === "in"
      ? "افزایش موجودی"
      : mode === "out"
        ? "کاهش موجودی"
        : "اصلاح موجودی";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !pending) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="inventory-modal-title"
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="inventory-modal-title" className="font-bold text-gray-800">
              {title}
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              {getInventoryProductName(stock)}
            </p>

            <p dir="ltr" className="mt-1 text-right text-xs text-gray-400">
              {stock.variant.sku} · {stock.warehouse.name}
            </p>
          </div>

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

        <div className="mt-5 grid grid-cols-3 gap-3 rounded-xl bg-[#f7f8f5] p-4 text-center">
          <div>
            <p className="text-xs text-gray-500">موجودی کل</p>
            <p className="mt-1 font-bold text-[#123f35]">
              {stock.quantity.toLocaleString("fa-IR")}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">رزروشده</p>
            <p className="mt-1 font-bold text-gray-700">
              {stock.reservedQuantity.toLocaleString("fa-IR")}
            </p>
          </div>

          <div>
            <p className="text-xs text-gray-500">قابل عرضه</p>
            <p className="mt-1 font-bold text-[#123f35]">
              {stock.availableQuantity.toLocaleString("fa-IR")}
            </p>
          </div>
        </div>

        <div className="mt-5">
          <label
            htmlFor="movement-quantity"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            {mode === "adjustment" ? "میزان تغییر (+ یا -)" : "تعداد"}
          </label>

          <input
            id="movement-quantity"
            type="number"
            min={mode === "adjustment" ? undefined : 1}
            step="1"
            value={quantity}
            disabled={pending}
            onChange={(event) => setQuantity(event.target.value)}
            placeholder={mode === "adjustment" ? "مثلاً 5 یا -3" : "تعداد کالا"}
            className={INVENTORY_INPUT_CLASS}
          />

          <p className="mt-2 text-xs leading-6 text-gray-400">
            {mode === "in"
              ? "مقدار مثبت به موجودی کل اضافه می‌شود."
              : mode === "out"
                ? "مقدار واردشده از موجودی قابل عرضه کم می‌شود."
                : "عدد مثبت موجودی را افزایش و عدد منفی آن را کاهش می‌دهد."}
          </p>
        </div>

        <div className="mt-4">
          <label
            htmlFor="movement-reason"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            دلیل عملیات
          </label>

          <textarea
            id="movement-reason"
            rows={3}
            maxLength={255}
            value={reason}
            disabled={pending}
            onChange={(event) => setReason(event.target.value)}
            placeholder="دلیل افزایش، کاهش یا اصلاح موجودی..."
            className={`${INVENTORY_INPUT_CLASS} resize-y`}
          />

          <p className="mt-1 text-left text-xs text-gray-400">
            {reason.length}/255
          </p>
        </div>

        {(formError || error) && (
          <p role="alert" className="mt-3 text-sm text-red-500">
            {formError || error}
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
            type="button"
            onClick={handleSubmit}
            disabled={pending}
            className="flex-1 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white hover:bg-[#1b5548] disabled:cursor-wait disabled:opacity-60"
          >
            {pending ? "در حال ثبت..." : "ثبت عملیات"}
          </button>
        </div>
      </div>
    </div>
  );
}
