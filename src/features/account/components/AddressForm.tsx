"use client";

import type { FormEvent } from "react";
import type { AddressFormValues, UserAddress } from "../types/address.types";

/**
 * Defines the properties required by the address form.
 */
type AddressFormProps = {
  /** Address being edited; null or undefined means create mode. */
  initialAddress?: UserAddress | null;
  /** Saves the submitted address values. */
  onSave: (values: AddressFormValues) => void | Promise<void>;
  /** Closes the form without saving. */
  onCancel: () => void;
  /** Indicates whether a save request is currently running. */
  isSubmitting?: boolean;
  /** Error message to display when the save request fails. */
  error?: string | null;
};

/**
 * Describes the text input fields displayed in the address form.
 */
const fields = [
  {
    name: "title",
    label: "عنوان آدرس",
    placeholder: "مثلاً خانه",
    required: false,
  },
  {
    name: "recipientName",
    label: "نام گیرنده",
    placeholder: "نام و نام خانوادگی",
    required: true,
  },
  {
    name: "mobile",
    label: "شماره موبایل",
    placeholder: "09123456789",
    required: true,
  },
  {
    name: "province",
    label: "استان",
    placeholder: "استان محل سکونت",
    required: true,
  },
  {
    name: "city",
    label: "شهر",
    placeholder: "شهر محل سکونت",
    required: true,
  },
  {
    name: "postalCode",
    label: "کد پستی",
    placeholder: "۱۰ رقم کد پستی",
    required: true,
  },
] as const;

/**
 * Renders a form for creating or editing a delivery address.
 *
 * @param props - Initial address, callbacks, and request state.
 * @returns The address form interface.
 */
export default function AddressForm({
  initialAddress,
  onSave,
  onCancel,
  isSubmitting = false,
  error,
}: AddressFormProps) {
  /**
   * Validates and submits the address form values.
   *
   * @param event - Native form submission event.
   */
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) return;

    const formData = new FormData(event.currentTarget);

    const values: AddressFormValues = {
      title: String(formData.get("title") ?? "").trim(),
      recipientName: String(formData.get("recipientName") ?? "").trim(),
      mobile: String(formData.get("mobile") ?? "").trim(),
      province: String(formData.get("province") ?? "").trim(),
      city: String(formData.get("city") ?? "").trim(),
      address: String(formData.get("address") ?? "").trim(),
      postalCode: String(formData.get("postalCode") ?? "").trim(),
    };

    await onSave(values);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6"
    >
      <h3 className="mb-5 text-lg font-bold text-[#123f35]">
        {initialAddress ? "ویرایش آدرس" : "افزودن آدرس جدید"}
      </h3>

      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <label
              htmlFor={`address-${field.name}`}
              className="block text-sm font-medium text-gray-700"
            >
              {field.label}
            </label>

            <input
              id={`address-${field.name}`}
              name={field.name}
              defaultValue={initialAddress?.[field.name] ?? ""}
              placeholder={field.placeholder}
              required={field.required}
              autoComplete="off"
              disabled={isSubmitting}
              inputMode={
                field.name === "mobile" || field.name === "postalCode"
                  ? "numeric"
                  : undefined
              }
              pattern={
                field.name === "mobile"
                  ? "09[0-9]{9}"
                  : field.name === "postalCode"
                    ? "[0-9]{10}"
                    : undefined
              }
              title={
                field.name === "mobile"
                  ? "شماره موبایل باید با 09 شروع شود و ۱۱ رقم باشد."
                  : field.name === "postalCode"
                    ? "کد پستی باید ۱۰ رقم باشد."
                    : undefined
              }
              dir={
                field.name === "mobile" || field.name === "postalCode"
                  ? "ltr"
                  : "rtl"
              }
              className="w-full rounded-xl border border-[#eae9e3] bg-[#fffefb] px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#123f35] focus:ring-2 focus:ring-[#123f35]/10 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        ))}

        <div className="space-y-2 sm:col-span-2">
          <label
            htmlFor="address-address"
            className="block text-sm font-medium text-gray-700"
          >
            نشانی کامل
          </label>

          <textarea
            id="address-address"
            name="address"
            defaultValue={initialAddress?.address ?? ""}
            required
            rows={3}
            disabled={isSubmitting}
            placeholder="خیابان، کوچه، پلاک و واحد"
            className="w-full resize-y rounded-xl border border-[#eae9e3] bg-[#fffefb] px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#123f35] focus:ring-2 focus:ring-[#123f35]/10 disabled:cursor-not-allowed disabled:opacity-60"
          />
        </div>
      </div>

      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[#eae9e3] pt-4">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="rounded-xl border border-[#eae9e3] px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          انصراف
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-[#123f35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5144] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting
            ? "در حال ذخیره..."
            : initialAddress
              ? "ذخیره تغییرات"
              : "ثبت آدرس"}
        </button>
      </div>
    </form>
  );
}
