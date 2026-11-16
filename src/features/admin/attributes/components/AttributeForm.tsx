"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Plus,
  Save,
  SlidersHorizontal,
  X,
  Trash2,
} from "lucide-react";

import type { AdminAttribute, AttributeType } from "../types/attribute.types";

type AttributeFormProps = {
  initialAttribute?: AdminAttribute;
};

type FormValues = {
  name: string;
  slug: string;
  type: AttributeType;
  values: string[];
  isFilterable: boolean;
  isRequired: boolean;
  status: "active" | "inactive";
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9]";

const labelClass = "mb-2 block text-sm font-medium text-gray-700";

const typeLabels: Record<AttributeType, string> = {
  text: "متنی",
  number: "عددی",
  select: "انتخابی",
  multiselect: "چندانتخابی",
};

export default function AttributeForm({
  initialAttribute,
}: AttributeFormProps) {
  const isEditing = Boolean(initialAttribute);

  const [values, setValues] = useState<FormValues>({
    name: initialAttribute?.name ?? "",
    slug: initialAttribute?.slug ?? "",
    type: initialAttribute?.type ?? "text",
    values: initialAttribute?.values ?? [],
    isFilterable: initialAttribute?.isFilterable ?? false,
    isRequired: initialAttribute?.isRequired ?? false,
    status: initialAttribute?.status ?? "active",
  });

  const [newValue, setNewValue] = useState("");
  const [notice, setNotice] = useState("");

  const updateField = <K extends keyof FormValues>(
    field: K,
    value: FormValues[K],
  ) => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const hasOptions = values.type === "select" || values.type === "multiselect";

  const addValue = () => {
    const value = newValue.trim();

    if (!value || values.values.includes(value)) return;

    updateField("values", [...values.values, value]);
    setNewValue("");
  };

  const removeValue = (valueToRemove: string) => {
    updateField(
      "values",
      values.values.filter((value) => value !== valueToRemove),
    );
  };

  const handleTypeChange = (type: AttributeType) => {
    updateField("type", type);

    if (type === "text" || type === "number") {
      updateField("values", []);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (hasOptions && values.values.length === 0) {
      setNotice("برای ویژگی انتخابی، حداقل یک مقدار تعریف کن.");
      return;
    }

    setNotice(
      isEditing
        ? "اطلاعات ویژگی بررسی شد. ذخیره‌سازی هنوز به API متصل نیست."
        : "ویژگی جدید بررسی شد. ذخیره‌سازی هنوز به API متصل نیست.",
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Link
          href="/admin/attributes"
          className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#123f35]"
        >
          <ArrowRight size={16} />
          بازگشت به ویژگی‌ها
        </Link>

        <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
          {isEditing ? "ویرایش ویژگی" : "افزودن ویژگی جدید"}
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          مشخصات قابل ثبت برای محصولات را تعریف کن.
        </p>
      </div>

      {notice && (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-xl border border-[#dce8d6] bg-[#edf4e9] p-4 text-sm leading-7 text-[#315b3d]"
        >
          <span>{notice}</span>
          <button
            type="button"
            onClick={() => setNotice("")}
            aria-label="بستن پیام"
          >
            <X size={18} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
            <h2 className="mb-5 font-bold text-gray-800">اطلاعات ویژگی</h2>

            <div className="space-y-5">
              <div>
                <label htmlFor="name" className={labelClass}>
                  نام ویژگی <span className="text-red-500">*</span>
                </label>
                <input
                  id="name"
                  required
                  value={values.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="مثلاً گرماژ"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="slug" className={labelClass}>
                  کلید ویژگی (Slug)
                </label>
                <input
                  id="slug"
                  dir="ltr"
                  value={values.slug}
                  onChange={(e) => updateField("slug", e.target.value)}
                  placeholder="grammage"
                  className={`${inputClass} text-left`}
                />
                <p className="mt-2 text-xs text-gray-400">
                  برای استفاده در API و ساختار داده محصول کاربرد دارد.
                </p>
              </div>

              <div>
                <label htmlFor="type" className={labelClass}>
                  نوع ورودی <span className="text-red-500">*</span>
                </label>
                <select
                  id="type"
                  value={values.type}
                  onChange={(e) =>
                    handleTypeChange(e.target.value as AttributeType)
                  }
                  className={inputClass}
                >
                  <option value="text">متنی</option>
                  <option value="number">عددی</option>
                  <option value="select">انتخابی</option>
                  <option value="multiselect">چندانتخابی</option>
                </select>

                <p className="mt-2 text-xs leading-6 text-gray-400">
                  {values.type === "text" &&
                    "مقدار ویژگی به‌صورت متن آزاد وارد می‌شود."}
                  {values.type === "number" &&
                    "مقدار ویژگی به‌صورت عدد وارد می‌شود."}
                  {values.type === "select" &&
                    "کاربر فقط یک مقدار از گزینه‌ها انتخاب می‌کند."}
                  {values.type === "multiselect" &&
                    "کاربر می‌تواند چند مقدار از گزینه‌ها انتخاب کند."}
                </p>
              </div>
            </div>
          </section>

          {hasOptions && (
            <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
              <h2 className="mb-2 font-bold text-gray-800">
                مقادیر قابل انتخاب
              </h2>

              <p className="mb-5 text-sm leading-6 text-gray-500">
                گزینه‌هایی را تعریف کن که هنگام ثبت محصول قابل انتخاب باشند.
              </p>

              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  value={newValue}
                  onChange={(e) => setNewValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addValue();
                    }
                  }}
                  placeholder="مثلاً سفید"
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={addValue}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#edf4e9] px-5 py-3 text-sm font-medium text-[#315b3d] transition hover:bg-[#e1ecd9]"
                >
                  <Plus size={17} />
                  افزودن مقدار
                </button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {values.values.map((value) => (
                  <span
                    key={value}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#eae9e3] bg-[#fafbf8] px-3 py-2 text-sm text-gray-700"
                  >
                    {value}
                    <button
                      type="button"
                      onClick={() => removeValue(value)}
                      aria-label={`حذف ${value}`}
                      className="text-gray-400 transition hover:text-red-500"
                    >
                      <X size={15} />
                    </button>
                  </span>
                ))}

                {values.values.length === 0 && (
                  <p className="w-full rounded-xl border border-dashed border-[#eae9e3] py-8 text-center text-xs text-gray-400">
                    هنوز مقداری تعریف نشده است.
                  </p>
                )}
              </div>

              <p className="mt-4 text-xs text-gray-400">
                تعداد مقادیر: {values.values.length.toLocaleString("fa-IR")}
              </p>
            </section>
          )}
        </div>

        <div className="space-y-6">
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
            <h2 className="mb-5 font-bold text-gray-800">تنظیمات ویژگی</h2>

            <div className="space-y-5">
              <ToggleField
                title="قابل استفاده در فیلتر"
                description="این ویژگی در فیلترهای صفحه محصولات نمایش داده شود."
                checked={values.isFilterable}
                onChange={(checked) => updateField("isFilterable", checked)}
              />

              <div className="border-t border-[#f0f0eb]" />

              <ToggleField
                title="ویژگی ضروری"
                description="ثبت محصول بدون مقدار این ویژگی مجاز نباشد."
                checked={values.isRequired}
                onChange={(checked) => updateField("isRequired", checked)}
              />

              <div className="border-t border-[#f0f0eb]" />

              <div>
                <label htmlFor="status" className={labelClass}>
                  وضعیت
                </label>
                <select
                  id="status"
                  value={values.status}
                  onChange={(e) =>
                    updateField(
                      "status",
                      e.target.value as FormValues["status"],
                    )
                  }
                  className={inputClass}
                >
                  <option value="active">فعال</option>
                  <option value="inactive">غیرفعال</option>
                </select>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
            <h2 className="mb-4 font-bold text-gray-800">پیش‌نمایش</h2>

            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-[#edf4e9] text-[#315b3d]">
                <SlidersHorizontal size={21} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-800">
                  {values.name || "نام ویژگی"}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  {typeLabels[values.type]}
                </p>
              </div>
            </div>

            {hasOptions && (
              <div className="mt-4 flex flex-wrap gap-2">
                {values.values.slice(0, 5).map((value) => (
                  <span
                    key={value}
                    className="rounded-lg bg-[#f6f6f1] px-2.5 py-1.5 text-xs text-gray-600"
                  >
                    {value}
                  </span>
                ))}
                {values.values.length > 5 && (
                  <span className="rounded-lg bg-[#f6f6f1] px-2.5 py-1.5 text-xs text-gray-500">
                    +{values.values.length - 5}
                  </span>
                )}
              </div>
            )}
          </section>

          <div className="flex flex-col gap-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#1b5548]"
            >
              <Save size={17} />
              {isEditing ? "ثبت تغییرات" : "ثبت ویژگی"}
            </button>

            <Link
              href="/admin/attributes"
              className="rounded-xl border border-[#eae9e3] bg-white px-5 py-3.5 text-center text-sm font-medium text-gray-600 transition hover:bg-[#f7f8f5]"
            >
              انصراف
            </Link>
          </div>
        </div>
      </div>
    </form>
  );
}

function ToggleField({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-start justify-between gap-4">
      <span className="min-w-0">
        <span className="block text-sm font-medium text-gray-700">{title}</span>
        <span className="mt-1 block text-xs leading-6 text-gray-400">
          {description}
        </span>
      </span>

      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 size-4 shrink-0 cursor-pointer accent-[#123f35]"
      />
    </label>
  );
}
