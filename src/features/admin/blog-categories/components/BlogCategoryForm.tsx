"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Save } from "lucide-react";
import type { AdminBlogCategory } from "../types/blog-category.types";

type BlogCategoryFormProps = {
  mode: "create" | "edit";
  initialData?: AdminBlogCategory;
};

export default function BlogCategoryForm({
  mode,
  initialData,
}: BlogCategoryFormProps) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [description, setDescription] = useState(
    initialData?.description ?? "",
  );
  const [status, setStatus] = useState<"active" | "inactive">(
    initialData?.status ?? "active",
  );
  const [notice, setNotice] = useState("");

  const generateSlug = (value: string) => {
    return value
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "");
  };

  const handleTitleChange = (value: string) => {
    setTitle(value);

    if (mode === "create") {
      setSlug(generateSlug(value));
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) {
      setNotice("نام دسته‌بندی را وارد کنید.");
      return;
    }

    if (!slug.trim()) {
      setNotice("نامک دسته‌بندی را وارد کنید.");
      return;
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      setNotice("نامک باید با حروف انگلیسی کوچک، عدد و خط تیره باشد.");
      return;
    }

    // در این مرحله فقط رابط کاربری و داده نمایشی داریم.
    setNotice(
      mode === "create"
        ? "دسته‌بندی به‌صورت نمایشی ثبت شد. برای ذخیره دائمی باید API متصل شود."
        : "تغییرات به‌صورت نمایشی ثبت شد. برای ذخیره دائمی باید API متصل شود.",
    );
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/blog-categories"
          className="rounded-xl border border-[#eae9e3] bg-white p-2.5 text-gray-500 transition hover:bg-gray-50"
        >
          <ArrowRight size={19} />
        </Link>

        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            {mode === "create" ? "ایجاد دسته‌بندی جدید" : "ویرایش دسته‌بندی"}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            اطلاعات دسته‌بندی بلاگ را وارد کنید.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
          <h2 className="font-semibold text-gray-800">اطلاعات اصلی</h2>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
            <Field label="نام دسته‌بندی" required>
              <input
                value={title}
                onChange={(event) => handleTitleChange(event.target.value)}
                placeholder="مثلاً راهنمای خرید"
                className="form-input"
              />
            </Field>

            <Field label="نامک (Slug)" required>
              <input
                value={slug}
                onChange={(event) => setSlug(event.target.value)}
                placeholder="buying-guides"
                dir="ltr"
                className="form-input text-left"
              />
              <p className="mt-2 text-xs text-gray-400">
                نامک باید انگلیسی و بدون فاصله باشد.
              </p>
            </Field>

            <div className="md:col-span-2">
              <Field label="توضیحات">
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={4}
                  placeholder="توضیح کوتاهی درباره این دسته‌بندی بنویسید..."
                  className="form-input resize-y"
                />
              </Field>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
          <h2 className="font-semibold text-gray-800">وضعیت انتشار</h2>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <label
              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 sm:flex-1 ${
                status === "active"
                  ? "border-[#78936e] bg-[#edf4e9]"
                  : "border-[#eae9e3]"
              }`}
            >
              <input
                type="radio"
                name="status"
                checked={status === "active"}
                onChange={() => setStatus("active")}
                className="accent-[#123f35]"
              />
              <span>
                <span className="block text-sm font-medium text-gray-800">
                  فعال
                </span>
                <span className="mt-1 block text-xs text-gray-500">
                  دسته‌بندی در سایت قابل نمایش است.
                </span>
              </span>
            </label>

            <label
              className={`flex cursor-pointer items-center gap-3 rounded-xl border p-4 sm:flex-1 ${
                status === "inactive"
                  ? "border-[#78936e] bg-[#edf4e9]"
                  : "border-[#eae9e3]"
              }`}
            >
              <input
                type="radio"
                name="status"
                checked={status === "inactive"}
                onChange={() => setStatus("inactive")}
                className="accent-[#123f35]"
              />
              <span>
                <span className="block text-sm font-medium text-gray-800">
                  غیرفعال
                </span>
                <span className="mt-1 block text-xs text-gray-500">
                  دسته‌بندی در سایت نمایش داده نمی‌شود.
                </span>
              </span>
            </label>
          </div>
        </div>

        {notice && (
          <div className="rounded-xl border border-[#dce8d5] bg-[#edf4e9] p-4 text-sm leading-7 text-[#456b3d]">
            {notice}
          </div>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            href="/admin/blog-categories"
            className="rounded-xl border border-[#eae9e3] px-5 py-3 text-center text-sm text-gray-600 transition hover:bg-gray-50"
          >
            انصراف
          </Link>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1b5547]"
          >
            <Save size={17} />
            {mode === "create" ? "ایجاد دسته‌بندی" : "ذخیره تغییرات"}
          </button>
        </div>
      </form>

      <style jsx>{`
        .form-input {
          width: 100%;
          border: 1px solid #eae9e3;
          border-radius: 12px;
          padding: 12px 14px;
          font-size: 14px;
          outline: none;
          transition: border-color 150ms ease;
          background: white;
        }

        .form-input:focus {
          border-color: #78936e;
        }

        .form-input::placeholder {
          color: #b0b0a8;
        }
      `}</style>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="mr-1 text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}
