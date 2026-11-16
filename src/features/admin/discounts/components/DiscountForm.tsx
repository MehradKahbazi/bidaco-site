"use client";

import { useState } from "react";
import type { FormEvent, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Save, TicketPercent } from "lucide-react";

import type { AdminDiscount, DiscountType } from "../types/discount.types";

type DiscountFormProps = {
  initialData?: AdminDiscount;
  mode: "create" | "edit";
};

type FormValues = {
  code: string;
  title: string;
  type: DiscountType;
  value: string;
  minOrderAmount: string;
  maxDiscountAmount: string;
  usageLimit: string;
  startDate: string;
  endDate: string;
  status: "active" | "inactive";
};

const emptyValues: FormValues = {
  code: "",
  title: "",
  type: "percentage",
  value: "",
  minOrderAmount: "0",
  maxDiscountAmount: "",
  usageLimit: "",
  startDate: "",
  endDate: "",
  status: "active",
};

export default function DiscountForm({ initialData, mode }: DiscountFormProps) {
  const [values, setValues] = useState<FormValues>(
    initialData
      ? {
          code: initialData.code,
          title: initialData.title,
          type: initialData.type,
          value: String(initialData.value),
          minOrderAmount: String(initialData.minOrderAmount),
          maxDiscountAmount: initialData.maxDiscountAmount
            ? String(initialData.maxDiscountAmount)
            : "",
          usageLimit:
            initialData.usageLimit !== undefined
              ? String(initialData.usageLimit)
              : "",
          startDate: initialData.startDate,
          endDate: initialData.endDate,
          status: initialData.status,
        }
      : emptyValues,
  );

  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const updateField = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K],
  ) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setNotice("");

    const code = values.code.trim().toUpperCase();
    const title = values.title.trim();
    const amount = Number(values.value);
    const minOrder = Number(values.minOrderAmount);
    const maxDiscount =
      values.maxDiscountAmount.trim() === ""
        ? undefined
        : Number(values.maxDiscountAmount);
    const usageLimit =
      values.usageLimit.trim() === "" ? undefined : Number(values.usageLimit);

    if (!code || !title) {
      setError("عنوان و کد تخفیف را وارد کنید.");
      return;
    }

    if (!/^[A-Z0-9_-]+$/.test(code)) {
      setError(
        "کد تخفیف فقط می‌تواند شامل حروف انگلیسی، عدد، خط تیره و زیرخط باشد.",
      );
      return;
    }

    if (
      !Number.isFinite(amount) ||
      amount <= 0 ||
      (values.type === "percentage" && amount > 100)
    ) {
      setError(
        values.type === "percentage"
          ? "درصد تخفیف باید عددی بین ۱ تا ۱۰۰ باشد."
          : "مبلغ تخفیف باید بیشتر از صفر باشد.",
      );
      return;
    }

    if (!Number.isFinite(minOrder) || minOrder < 0) {
      setError("حداقل مبلغ سفارش معتبر نیست.");
      return;
    }

    if (
      maxDiscount !== undefined &&
      (!Number.isFinite(maxDiscount) || maxDiscount <= 0)
    ) {
      setError("سقف تخفیف باید بیشتر از صفر باشد.");
      return;
    }

    if (
      usageLimit !== undefined &&
      (!Number.isInteger(usageLimit) || usageLimit <= 0)
    ) {
      setError("محدودیت استفاده باید یک عدد صحیح و بیشتر از صفر باشد.");
      return;
    }

    if (!values.startDate || !values.endDate) {
      setError("تاریخ شروع و پایان اعتبار را مشخص کنید.");
      return;
    }

    if (values.startDate > values.endDate) {
      setError("تاریخ پایان باید بعد از تاریخ شروع باشد.");
      return;
    }

    if (values.type === "fixed" && maxDiscount !== undefined) {
      setError("سقف تخفیف فقط برای تخفیف درصدی قابل استفاده است.");
      return;
    }

    setNotice(
      mode === "create"
        ? `کد تخفیف ${code} به‌صورت آزمایشی ثبت شد.`
        : `تغییرات کد ${code} به‌صورت آزمایشی ذخیره شد.`,
    );
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/discounts"
          className="rounded-xl border border-[#eae9e3] p-2 text-gray-500 hover:bg-white"
          aria-label="بازگشت"
        >
          <ArrowRight size={19} />
        </Link>

        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            {mode === "create" ? "ایجاد کد تخفیف" : "ویرایش کد تخفیف"}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            اطلاعات و شرایط استفاده از کد تخفیف را تنظیم کنید.
          </p>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {notice && (
        <div className="rounded-xl border border-green-100 bg-green-50 px-4 py-3 text-sm text-green-800">
          {notice}
          <p className="mt-1 text-xs text-green-700">
            این نسخه آزمایشی است؛ اطلاعات هنوز در داده‌های مشترک ذخیره نمی‌شوند.
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
          <div className="mb-5 flex items-center gap-2">
            <TicketPercent className="text-[#78936e]" size={20} />
            <h2 className="font-bold text-[#123f35]">اطلاعات تخفیف</h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="عنوان تخفیف">
              <input
                value={values.title}
                onChange={(e) => updateField("title", e.target.value)}
                placeholder="مثلاً تخفیف اولین خرید"
                className={inputClass}
              />
            </Field>

            <Field label="کد تخفیف">
              <input
                value={values.code}
                onChange={(e) =>
                  updateField("code", e.target.value.toUpperCase())
                }
                placeholder="مثلاً WELCOME20"
                dir="ltr"
                className={`${inputClass} text-left uppercase`}
              />
            </Field>

            <Field label="نوع تخفیف">
              <select
                value={values.type}
                onChange={(e) =>
                  updateField("type", e.target.value as DiscountType)
                }
                className={inputClass}
              >
                <option value="percentage">درصدی</option>
                <option value="fixed">مبلغ ثابت</option>
              </select>
            </Field>

            <Field
              label={
                values.type === "percentage"
                  ? "درصد تخفیف"
                  : "مبلغ تخفیف (تومان)"
              }
            >
              <input
                type="number"
                min="1"
                max={values.type === "percentage" ? "100" : undefined}
                value={values.value}
                onChange={(e) => updateField("value", e.target.value)}
                placeholder={values.type === "percentage" ? "۲۰" : "۵۰۰۰۰"}
                className={inputClass}
              />
            </Field>

            <Field label="حداقل مبلغ سفارش (تومان)">
              <input
                type="number"
                min="0"
                value={values.minOrderAmount}
                onChange={(e) => updateField("minOrderAmount", e.target.value)}
                className={inputClass}
              />
            </Field>

            {values.type === "percentage" && (
              <Field label="سقف مبلغ تخفیف (تومان)">
                <input
                  type="number"
                  min="1"
                  value={values.maxDiscountAmount}
                  onChange={(e) =>
                    updateField("maxDiscountAmount", e.target.value)
                  }
                  placeholder="اختیاری"
                  className={inputClass}
                />
              </Field>
            )}

            <Field label="محدودیت تعداد استفاده">
              <input
                type="number"
                min="1"
                value={values.usageLimit}
                onChange={(e) => updateField("usageLimit", e.target.value)}
                placeholder="خالی = نامحدود"
                className={inputClass}
              />
            </Field>
          </div>
        </section>

        <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
          <h2 className="mb-5 font-bold text-[#123f35]">مدت اعتبار</h2>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <Field label="تاریخ شروع">
              <input
                type="date"
                value={values.startDate}
                onChange={(e) => updateField("startDate", e.target.value)}
                className={inputClass}
              />
            </Field>

            <Field label="تاریخ پایان">
              <input
                type="date"
                value={values.endDate}
                onChange={(e) => updateField("endDate", e.target.value)}
                className={inputClass}
              />
            </Field>
          </div>
        </section>

        <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
          <h2 className="mb-4 font-bold text-[#123f35]">وضعیت کد تخفیف</h2>

          <label className="flex cursor-pointer items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-gray-700">
                فعال‌سازی کد تخفیف
              </p>
              <p className="mt-1 text-xs text-gray-400">
                کد غیرفعال در سفارش‌ها قابل استفاده نخواهد بود.
              </p>
            </div>

            <input
              type="checkbox"
              checked={values.status === "active"}
              onChange={(e) =>
                updateField("status", e.target.checked ? "active" : "inactive")
              }
              className="h-5 w-5 accent-[#123f35]"
            />
          </label>
        </section>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            href="/admin/discounts"
            className="rounded-xl border border-[#eae9e3] px-5 py-3 text-center text-sm text-gray-600"
          >
            بازگشت
          </Link>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-6 py-3 text-sm font-medium text-white hover:bg-[#0d3028]"
          >
            <Save size={17} />
            {mode === "create" ? "ثبت کد تخفیف" : "ذخیره تغییرات"}
          </button>
        </div>
      </form>
    </div>
  );
}

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-3 py-3 text-sm outline-none transition focus:border-[#78936e]";

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-gray-600">{label}</span>
      {children}
    </label>
  );
}
