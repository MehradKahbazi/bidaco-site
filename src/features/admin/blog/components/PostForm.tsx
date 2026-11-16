"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Save, Eye, FileText } from "lucide-react";

import { mockBlogCategories } from "../data/posts.mock";
import type { AdminPost, PostStatus } from "../types/blog.types";

type PostFormProps = {
  mode: "create" | "edit";
  initialData?: AdminPost;
};

type FormValues = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  categoryId: string;
  author: string;
  status: PostStatus;
  publishedAt: string;
};

const emptyValues: FormValues = {
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  coverImage: "",
  categoryId: "",
  author: "مدیر محتوا",
  status: "draft",
  publishedAt: "",
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-3 py-3 text-sm outline-none transition focus:border-[#78936e]";

export default function PostForm({ mode, initialData }: PostFormProps) {
  const [values, setValues] = useState<FormValues>(
    initialData
      ? {
          title: initialData.title,
          slug: initialData.slug,
          excerpt: initialData.excerpt,
          content: initialData.content,
          coverImage: initialData.coverImage,
          categoryId: initialData.categoryId,
          author: initialData.author,
          status: initialData.status,
          publishedAt: initialData.publishedAt ?? "",
        }
      : emptyValues,
  );

  const [error, setError] = useState("");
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

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setNotice("");

    const title = values.title.trim();
    const slug = values.slug.trim().toLowerCase();
    const excerpt = values.excerpt.trim();
    const content = values.content.trim();

    if (!title || !slug || !excerpt || !content) {
      setError("عنوان، نامک، خلاصه و متن مقاله الزامی هستند.");
      return;
    }

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      setError(
        "نامک باید انگلیسی باشد و فقط حروف کوچک، عدد و خط تیره داشته باشد.",
      );
      return;
    }

    if (!values.categoryId) {
      setError("دسته‌بندی مقاله را انتخاب کنید.");
      return;
    }

    if (!values.author.trim()) {
      setError("نام نویسنده را وارد کنید.");
      return;
    }

    if (values.status === "scheduled" && !values.publishedAt) {
      setError("برای مقاله زمان‌بندی‌شده، تاریخ انتشار مشخص کنید.");
      return;
    }

    if (
      values.status === "scheduled" &&
      values.publishedAt <= new Date().toISOString().slice(0, 10)
    ) {
      setError("تاریخ انتشار زمان‌بندی‌شده باید در آینده باشد.");
      return;
    }

    setNotice(
      mode === "create"
        ? "مقاله به‌صورت آزمایشی ثبت شد."
        : "تغییرات مقاله به‌صورت آزمایشی ذخیره شد.",
    );
  };

  return (
    <div className="space-y-6" dir="rtl">
      <div className="flex items-center gap-3">
        <Link
          href="/admin/blog"
          className="rounded-xl border border-[#eae9e3] p-2 text-gray-500 hover:bg-white"
          aria-label="بازگشت به مقالات"
        >
          <ArrowRight size={19} />
        </Link>

        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            {mode === "create" ? "ایجاد مقاله جدید" : "ویرایش مقاله"}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            محتوای مقاله و تنظیمات انتشار را مدیریت کنید.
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
            این نسخه آزمایشی است و اطلاعات هنوز در داده‌های مشترک ذخیره
            نمی‌شوند.
          </p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_320px]"
      >
        <div className="space-y-5">
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
            <div className="mb-5 flex items-center gap-2">
              <FileText size={19} className="text-[#78936e]" />
              <h2 className="font-bold text-[#123f35]">محتوای مقاله</h2>
            </div>

            <div className="space-y-5">
              <Field label="عنوان مقاله">
                <input
                  value={values.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  placeholder="عنوان مقاله را وارد کنید"
                  className={inputClass}
                />
              </Field>

              <Field label="نامک (Slug)">
                <input
                  dir="ltr"
                  value={values.slug}
                  onChange={(e) => updateField("slug", e.target.value)}
                  placeholder="article-url-slug"
                  className={`${inputClass} text-left`}
                />
                <p className="mt-1 text-xs text-gray-400" dir="ltr">
                  /blog/{values.slug || "article-url-slug"}
                </p>
              </Field>

              <Field label="خلاصه مقاله">
                <textarea
                  rows={3}
                  value={values.excerpt}
                  onChange={(e) => updateField("excerpt", e.target.value)}
                  placeholder="خلاصه کوتاهی برای نمایش در فهرست مقالات..."
                  className={`${inputClass} resize-y`}
                />
              </Field>

              <Field label="متن مقاله">
                <textarea
                  rows={16}
                  value={values.content}
                  onChange={(e) => updateField("content", e.target.value)}
                  placeholder="متن کامل مقاله را وارد کنید..."
                  className={`${inputClass} min-h-80 resize-y leading-8`}
                />
                <p className="mt-1 text-xs text-gray-400">
                  در نسخه فعلی، متن ساده ذخیره می‌شود. ویرایشگر حرفه‌ای در مرحله
                  بعد قابل اضافه شدن است.
                </p>
              </Field>
            </div>
          </section>

          <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
            <h2 className="mb-5 font-bold text-[#123f35]">تصویر شاخص</h2>

            <Field label="آدرس تصویر">
              <input
                dir="ltr"
                value={values.coverImage}
                onChange={(e) => updateField("coverImage", e.target.value)}
                placeholder="/blog/article-cover.jpg"
                className={`${inputClass} text-left`}
              />
            </Field>

            <div className="mt-3 rounded-xl bg-[#f7f7f3] p-3 text-xs leading-6 text-gray-500">
              فعلاً مسیر تصویر را وارد کنید. آپلود مستقیم فایل را در مرحله اتصال
              به فضای ذخیره‌سازی اضافه می‌کنیم.
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
            <h2 className="mb-5 font-bold text-[#123f35]">تنظیمات انتشار</h2>

            <div className="space-y-4">
              <Field label="وضعیت مقاله">
                <select
                  value={values.status}
                  onChange={(e) =>
                    updateField("status", e.target.value as PostStatus)
                  }
                  className={inputClass}
                >
                  <option value="draft">پیش‌نویس</option>
                  <option value="published">منتشر شده</option>
                  <option value="scheduled">زمان‌بندی شده</option>
                </select>
              </Field>

              {values.status === "scheduled" && (
                <Field label="تاریخ انتشار">
                  <input
                    type="date"
                    value={values.publishedAt}
                    onChange={(e) => updateField("publishedAt", e.target.value)}
                    className={inputClass}
                  />
                </Field>
              )}

              <Field label="نویسنده">
                <input
                  value={values.author}
                  onChange={(e) => updateField("author", e.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>
          </section>

          <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
            <h2 className="mb-5 font-bold text-[#123f35]">دسته‌بندی مقاله</h2>

            <Field label="انتخاب دسته‌بندی">
              <select
                value={values.categoryId}
                onChange={(e) => updateField("categoryId", e.target.value)}
                className={inputClass}
              >
                <option value="">انتخاب کنید</option>
                {mockBlogCategories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.title}
                  </option>
                ))}
              </select>
            </Field>
          </section>

          <div className="space-y-2 rounded-2xl border border-[#eae9e3] bg-white p-4">
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white hover:bg-[#0d3028]"
            >
              <Save size={17} />
              {mode === "create" ? "ثبت مقاله" : "ذخیره تغییرات"}
            </button>

            <Link
              href="/admin/blog"
              className="block rounded-xl border border-[#eae9e3] px-4 py-3 text-center text-sm text-gray-600 hover:bg-gray-50"
            >
              انصراف
            </Link>

            <p className="flex items-center justify-center gap-1 pt-2 text-xs text-gray-400">
              <Eye size={14} />
              پیش‌نمایش کامل بعد از اتصال به سایت فعال می‌شود.
            </p>
          </div>
        </aside>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-gray-600">{label}</span>
      {children}
    </label>
  );
}
