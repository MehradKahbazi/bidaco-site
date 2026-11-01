"use client";

import type { FormEvent } from "react";
import type { AddressFormValues, UserAddress } from "../types/address.types";

type AddressFormProps = {
  initialAddress?: UserAddress | null;
  onSave: (values: AddressFormValues) => void;
  onCancel: () => void;
};

const fields = [
  {
    name: "title",
    label: "عنوان آدرس",
    placeholder: "مثلاً خانه",
    required: true,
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
  { name: "city", label: "شهر", placeholder: "شهر محل سکونت", required: true },
  {
    name: "postalCode",
    label: "کد پستی",
    placeholder: "۱۰ رقم کد پستی",
    required: true,
  },
] as const;

export default function AddressForm({
  initialAddress,
  onSave,
  onCancel,
}: AddressFormProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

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

    onSave(values);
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
              className="w-full rounded-xl border border-[#eae9e3] bg-[#fffefb] px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#123f35] focus:ring-2 focus:ring-[#123f35]/10"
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
            placeholder="خیابان، کوچه، پلاک و واحد"
            className="w-full resize-y rounded-xl border border-[#eae9e3] bg-[#fffefb] px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#123f35] focus:ring-2 focus:ring-[#123f35]/10"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[#eae9e3] pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-[#eae9e3] px-5 py-3 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
        >
          انصراف
        </button>

        <button
          type="submit"
          className="rounded-xl bg-[#123f35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5144]"
        >
          {initialAddress ? "ذخیره تغییرات" : "ثبت آدرس"}
        </button>
      </div>
    </form>
  );
}
