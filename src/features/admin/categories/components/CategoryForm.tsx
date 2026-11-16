"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Save, FolderTree, ImagePlus, X } from "lucide-react";

import type { AdminCategory } from "../types/category.types";
import { mockAdminCategories } from "../data/categories.mock";

type CategoryFormProps = {
  initialCategory?: AdminCategory;
};

type FormValues = {
  title: string;
  slug: string;
  description: string;
  parentId: string;
  status: "active" | "inactive";
  image: string;
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9]";

const labelClass = "mb-2 block text-sm font-medium text-gray-700";

export default function CategoryForm({ initialCategory }: CategoryFormProps) {
  const isEditing = Boolean(initialCategory);

  const [values, setValues] = useState<FormValues>({
    title: initialCategory?.title ?? "",
    slug: initialCategory?.slug ?? "",
    description: initialCategory?.description ?? "",
    parentId: initialCategory?.parentId ?? "",
    status: initialCategory?.status ?? "active",
    image: initialCategory?.image ?? "",
  });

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

  const availableParents = mockAdminCategories.filter(
    (category) =>
      category.id !== initialCategory?.id &&
      category.parentId !== initialCategory?.id,
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setNotice(
      isEditing
        ? "اطلاعات دسته‌بندی بررسی شد. ذخیره‌سازی هنوز به API متصل نیست."
        : "اطلاعات دسته‌بندی جدید بررسی شد. ذخیره‌سازی هنوز به API متصل نیست.",
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Link
          href="/admin/categories"
          className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#123f35]"
        >
          <ArrowRight size={16} />
          بازگشت به دسته‌بندی‌ها
        </Link>

        <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
          {isEditing ? "ویرایش دسته‌بندی" : "افزودن دسته‌بندی"}
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          اطلاعات دسته‌بندی را وارد یا ویرایش کن.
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
            <h2 className="mb-5 font-bold text-gray-800">اطلاعات عمومی</h2>

            <div className="space-y-5">
              <div>
                <label htmlFor="title" className={labelClass}>
                  نام دسته‌بندی <span className="text-red-500">*</span>
                </label>
                <input
                  id="title"
                  required
                  value={values.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  placeholder="مثلاً کاغذ تحریر"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="slug" className={labelClass}>
                  آدرس دسته‌بندی (Slug)
                </label>
                <input
                  id="slug"
                  dir="ltr"
                  value={values.slug}
                  onChange={(e) => updateField("slug", e.target.value)}
                  placeholder="writing-paper"
                  className={`${inputClass} text-left`}
                />
              </div>

              <div>
                <label htmlFor="description" className={labelClass}>
                  توضیحات
                </label>
                <textarea
                  id="description"
                  rows={5}
                  value={values.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  placeholder="توضیح کوتاهی درباره این دسته‌بندی..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div>
                <label htmlFor="parentId" className={labelClass}>
                  دسته‌بندی والد
                </label>
                <select
                  id="parentId"
                  value={values.parentId}
                  onChange={(e) => updateField("parentId", e.target.value)}
                  className={inputClass}
                >
                  <option value="">بدون والد (دسته‌بندی اصلی)</option>
                  {availableParents.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.title}
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-xs leading-6 text-gray-400">
                  برای ساخت زیردسته، دسته‌بندی والد را انتخاب کن.
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
            <h2 className="mb-5 font-bold text-gray-800">تصویر دسته‌بندی</h2>

            <label htmlFor="image" className={labelClass}>
              مسیر تصویر
            </label>

            <input
              id="image"
              dir="ltr"
              value={values.image}
              onChange={(e) => updateField("image", e.target.value)}
              placeholder="/images/category-paper.jpg"
              className={`${inputClass} text-left`}
            />

            {values.image ? (
              <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#eae9e3] p-3">
                <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f6f6f1]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={values.image}
                    alt={values.title || "تصویر دسته‌بندی"}
                    className="size-full object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-700">
                    پیش‌نمایش تصویر
                  </p>
                  <p dir="ltr" className="mt-1 truncate text-xs text-gray-400">
                    {values.image}
                  </p>
                </div>
              </div>
            ) : (
              <div className="mt-4 flex min-h-28 flex-col items-center justify-center rounded-xl border border-dashed border-[#d8ddd3] bg-[#fafbf8] text-gray-400">
                <ImagePlus size={26} />
                <span className="mt-2 text-xs">تصویری انتخاب نشده است</span>
              </div>
            )}
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
            <h2 className="mb-5 font-bold text-gray-800">وضعیت دسته‌بندی</h2>

            <label htmlFor="status" className={labelClass}>
              وضعیت انتشار
            </label>

            <select
              id="status"
              value={values.status}
              onChange={(e) =>
                updateField("status", e.target.value as FormValues["status"])
              }
              className={inputClass}
            >
              <option value="active">فعال</option>
              <option value="inactive">غیرفعال</option>
            </select>
          </section>

          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
            <h2 className="mb-4 font-bold text-gray-800">خلاصه</h2>

            <div className="flex items-center gap-3">
              <span className="flex size-11 items-center justify-center rounded-xl bg-[#edf4e9] text-[#315b3d]">
                <FolderTree size={21} />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-gray-800">
                  {values.title || "نام دسته‌بندی"}
                </p>
                <p className="mt-1 text-xs text-gray-400">
                  {values.parentId ? "زیردسته" : "دسته‌بندی اصلی"}
                </p>
              </div>
            </div>
          </section>

          <div className="flex flex-col gap-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#1b5548]"
            >
              <Save size={17} />
              {isEditing ? "ثبت تغییرات" : "ثبت دسته‌بندی"}
            </button>

            <Link
              href="/admin/categories"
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
