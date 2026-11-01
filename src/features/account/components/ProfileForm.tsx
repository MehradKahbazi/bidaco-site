"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, Save } from "lucide-react";

type ProfileFormProps = {
  initialData: {
    firstName: string;
    lastName: string;
    mobile: string;
    email: string;
  };
};

export default function ProfileForm({ initialData }: ProfileFormProps) {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const profile = {
      firstName: String(formData.get("firstName") ?? "").trim(),
      lastName: String(formData.get("lastName") ?? "").trim(),
      mobile: String(formData.get("mobile") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
    };

    if (!profile.firstName || !profile.lastName) {
      setMessage("نام و نام خانوادگی را وارد کنید.");
      return;
    }

    // TODO: ارسال profile به API
    console.log("Profile form:", profile);
    setMessage("اعتبارسنجی انجام شد؛ ذخیره‌سازی با اتصال API فعال می‌شود.");
  }

  const fields = [
    {
      name: "firstName",
      label: "نام",
      value: initialData.firstName,
      required: true,
      autoComplete: "given-name",
    },
    {
      name: "lastName",
      label: "نام خانوادگی",
      value: initialData.lastName,
      required: true,
      autoComplete: "family-name",
    },
    {
      name: "mobile",
      label: "شماره موبایل",
      value: initialData.mobile,
      required: false,
      autoComplete: "tel",
    },
    {
      name: "email",
      label: "ایمیل",
      value: initialData.email,
      required: false,
      autoComplete: "email",
    },
  ] as const;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <label
              htmlFor={field.name}
              className="block text-sm font-medium text-gray-700"
            >
              {field.label}
            </label>

            <input
              id={field.name}
              name={field.name}
              type={field.name === "email" ? "email" : "text"}
              defaultValue={field.value}
              required={field.required}
              autoComplete={field.autoComplete}
              dir={
                field.name === "email" || field.name === "mobile"
                  ? "ltr"
                  : "rtl"
              }
              className="w-full rounded-xl border border-[#eae9e3] bg-[#fffefb] px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#123f35] focus:ring-2 focus:ring-[#123f35]/10"
            />
          </div>
        ))}
      </div>

      {message && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-xl bg-[#edf4e9] p-3 text-sm text-[#123f35]"
        >
          <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          <p>{message}</p>
        </div>
      )}

      <div className="flex justify-end border-t border-[#eae9e3] pt-4">
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5144]"
        >
          <Save size={18} />
          ذخیره تغییرات
        </button>
      </div>
    </form>
  );
}
