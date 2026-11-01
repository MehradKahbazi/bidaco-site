"use client";

import { useEffect, useState } from "react";
import {
  UserRound,
  Phone,
  Mail,
  Save,
  CheckCircle2,
} from "lucide-react";

type ProfileForm = {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
};

const initialProfile: ProfileForm = {
  firstName: "مهراد",
  lastName: "کاهبازی",
  phone: "09123456789",
  email: "mehrad@example.com",
};

const inputClassName =
  "h-12 w-full rounded-xl border border-[#eae9e3] bg-white px-4 text-sm text-[#123f35] outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9]";

export default function ProfilePage() {
  const [form, setForm] = useState<ProfileForm>(initialProfile);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    if (!notice) return;

    const timeout = setTimeout(() => setNotice(""), 3000);

    return () => clearTimeout(timeout);
  }, [notice]);

  function handleChange(field: keyof ProfileForm, value: string) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // TODO: Send profile data to API
    console.log("Updated profile:", form);

    setNotice("اطلاعات حساب کاربری با موفقیت ذخیره شد.");
  }

  return (
    <main className="space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-xl font-extrabold text-[#123f35] sm:text-2xl">
          اطلاعات حساب کاربری
        </h1>
        <p className="mt-2 text-sm leading-7 text-gray-500">
          اطلاعات شخصی خودت رو مشاهده و ویرایش کن.
        </p>
      </div>

      {/* Profile card */}
      <div className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
        {/* Card header */}
        <div className="flex items-center gap-3 border-b border-[#eae9e3] p-5 sm:p-6">
          <div className="grid size-12 shrink-0 place-items-center rounded-full bg-[#edf4e9] text-[#123f35]">
            <UserRound size={24} strokeWidth={1.7} />
          </div>

          <div>
            <h2 className="font-bold text-[#123f35]">
              مشخصات فردی
            </h2>
            <p className="mt-1 text-xs text-gray-400">
              اطلاعات پایه حساب کاربری
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {/* First name */}
            <div>
              <label
                htmlFor="firstName"
                className="mb-2 block text-sm font-semibold text-[#123f35]"
              >
                نام
              </label>

              <input
                id="firstName"
                type="text"
                value={form.firstName}
                onChange={(e) =>
                  handleChange("firstName", e.target.value)
                }
                placeholder="نام خود را وارد کن"
                className={inputClassName}
                required
              />
            </div>

            {/* Last name */}
            <div>
              <label
                htmlFor="lastName"
                className="mb-2 block text-sm font-semibold text-[#123f35]"
              >
                نام خانوادگی
              </label>

              <input
                id="lastName"
                type="text"
                value={form.lastName}
                onChange={(e) =>
                  handleChange("lastName", e.target.value)
                }
                placeholder="نام خانوادگی خود را وارد کن"
                className={inputClassName}
                required
              />
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="phone"
                className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#123f35]"
              >
                <Phone size={15} />
                شماره موبایل
              </label>

              <input
                id="phone"
                type="tel"
                dir="ltr"
                value={form.phone}
                onChange={(e) =>
                  handleChange("phone", e.target.value)
                }
                placeholder="09123456789"
                className={`${inputClassName} text-left`}
                required
              />

              <p className="mt-2 text-xs text-gray-400">
                شماره موبایل برای اطلاع‌رسانی سفارش‌ها استفاده می‌شود.
              </p>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#123f35]"
              >
                <Mail size={15} />
                ایمیل
              </label>

              <input
                id="email"
                type="email"
                dir="ltr"
                value={form.email}
                onChange={(e) =>
                  handleChange("email", e.target.value)
                }
                placeholder="example@email.com"
                className={`${inputClassName} text-left`}
              />
            </div>
          </div>

          {/* Notice */}
          <div
            className={`mt-6 transition-opacity duration-300 ${
              notice ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
            role="status"
            aria-live="polite"
          >
            <div className="flex min-h-11 items-center gap-2 rounded-xl bg-[#edf4e9] px-4 py-3 text-sm text-[#123f35]">
              <CheckCircle2 size={18} className="shrink-0" />
              {notice || "\u00A0"}
            </div>
          </div>

          {/* Submit */}
          <div className="mt-6 flex justify-end border-t border-[#eae9e3] pt-6">
            <button
              type="submit"
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-6 text-sm font-bold text-white transition hover:bg-[#1b5748] sm:w-auto"
            >
              <Save size={18} />
              ذخیره تغییرات
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}