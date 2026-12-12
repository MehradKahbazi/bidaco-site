"use client";

import { useState } from "react";
import { X } from "lucide-react";

import type {
  AdminShippingMethod,
  CreateShippingMethodPayload,
} from "../types/shipping.types";

/**
 * Props accepted by the shipping method form dialog.
 */
interface ShippingMethodFormDialogProps {
  shippingMethod: AdminShippingMethod | null;
  pending: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateShippingMethodPayload) => Promise<void>;
}

/**
 * Creates or edits a shipping method.
 *
 * @param props - Shipping method form properties.
 * @returns Shipping method form dialog.
 */
export default function ShippingMethodFormDialog({
  shippingMethod,
  pending,
  onClose,
  onSubmit,
}: ShippingMethodFormDialogProps) {
  const [name, setName] = useState(shippingMethod?.name ?? "");
  const [price, setPrice] = useState(shippingMethod?.price ?? "");
  const [active, setActive] = useState(shippingMethod?.active ?? true);
  const [formError, setFormError] = useState("");

  const isEditing = Boolean(shippingMethod);

  /**
   * Validates and submits shipping method information.
   *
   * @param event - Form submission event.
   * @returns Promise resolved after submission.
   */
  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedName = name.trim();
    const normalizedPrice = price.trim();

    if (!normalizedName) {
      setFormError("نام روش ارسال را وارد کن.");
      return;
    }

    if (normalizedName.length > 150) {
      setFormError("نام روش ارسال نباید بیشتر از ۱۵۰ کاراکتر باشد.");
      return;
    }

    if (!/^\d{1,15}$/.test(normalizedPrice)) {
      setFormError("هزینه ارسال باید یک عدد صحیح و غیرمنفی باشد.");
      return;
    }

    setFormError("");

    await onSubmit({
      name: normalizedName,
      price: normalizedPrice,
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
        aria-labelledby="shipping-method-form-title"
        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-xl sm:p-6"
      >
        <div className="flex items-center justify-between gap-3">
          <h2
            id="shipping-method-form-title"
            className="font-bold text-gray-800"
          >
            {isEditing ? "ویرایش روش ارسال" : "ایجاد روش ارسال جدید"}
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
              htmlFor="shipping-method-name"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              نام روش ارسال
            </label>

            <input
              id="shipping-method-name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              maxLength={150}
              required
              autoFocus
              placeholder="مثلاً ارسال با پست پیشتاز"
              className="min-h-11 w-full rounded-xl border border-[#eae9e3] px-3 text-sm outline-none transition focus:border-[#78936e]"
            />
          </div>

          <div>
            <label
              htmlFor="shipping-method-price"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              هزینه ارسال (تومان)
            </label>

            <input
              id="shipping-method-price"
              type="text"
              inputMode="numeric"
              dir="ltr"
              value={price}
              onChange={(event) =>
                setPrice(event.target.value.replace(/\D/g, ""))
              }
              maxLength={15}
              required
              placeholder="150000"
              className="min-h-11 w-full rounded-xl border border-[#eae9e3] px-3 text-left text-sm outline-none transition focus:border-[#78936e]"
            />

            <p className="mt-1 text-xs text-gray-400">
              مبلغ به تومان و بدون جداکننده وارد شود.
            </p>
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-[#f7f8f5] p-3">
            <input
              type="checkbox"
              checked={active}
              onChange={(event) => setActive(event.target.checked)}
              className="size-4 accent-[#123f35]"
            />

            <span className="text-sm text-gray-700">
              این روش ارسال فعال باشد
            </span>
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
                : "ایجاد روش ارسال"}
          </button>
        </div>
      </form>
    </div>
  );
}
