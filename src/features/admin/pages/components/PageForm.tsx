"use client";

import { useState } from "react";
import type { ReactNode, FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Save, Eye } from "lucide-react";
import type { AdminCmsPage, CmsPageStatus } from "../types/page.types";

type PageFormProps = {
  mode: "create" | "edit";
  initialData?: AdminCmsPage;
};

export default function PageForm({ mode, initialData }: PageFormProps) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [excerpt, setExcerpt] = useState(initialData?.excerpt ?? "");
  const [content, setContent] = useState(initialData?.content ?? "");
  const [metaTitle, setMetaTitle] = useState(initialData?.metaTitle ?? "");
  const [metaDescription, setMetaDescription] = useState(
    initialData?.metaDescription ?? "",
  );
  const [author, setAuthor] = useState(initialData?.author ?? "مدیر سایت");
  const [status, setStatus] = useState<CmsPageStatus>(
    initialData?.status ?? "draft",
  );
  const [showInMenu, setShowInMenu] = useState(
    initialData?.showInMenu ?? false,
  );
  const [publishDate, setPublishDate] = useState(
    initialData?.publishedAt ?? "",
  );
  const [notice, setNotice] = useState("");

  const generateSlug = (value: string) =>
    value
      .trim()
      .toLowerCase()
      .replace(/\s+/g, "-")
      .replace(/[^\w-]/g, "");

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (mode === "create") setSlug(generateSlug(value));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) {
      setNotice("عنوان صفحه را وارد کنید.");
      return;
    }

    if (!slug.trim() || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      setNotice("نامک باید انگلیسی و شامل حروف کوچک، عدد و خط تیره باشد.");
      return;
    }

    if (!content.trim()) {
      setNotice("محتوای صفحه را وارد کنید.");
      return;
    }

    if (status === "scheduled" && !publishDate) {
      setNotice("برای انتشار زمان‌بندی‌شده، تاریخ انتشار را وارد کنید.");
      return;
    }

    setNotice(
      mode === "create"
        ? "صفحه به‌صورت نمایشی ثبت شد. برای ذخیره دائمی باید API متصل شود."
        : "تغییرات به‌صورت نمایشی ثبت شد. برای ذخیره دائمی باید API متصل شود.",
    );
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/admin/pages"
            className="rounded-xl border border-[#eae9e3] bg-white p-2.5 text-gray-500 hover:bg-gray-50"
          >
            <ArrowRight size={19} />
          </Link>

          <div>
            <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
              {mode === "create" ? "ایجاد صفحه جدید" : "ویرایش صفحه"}
            </h1>
            <p className="mt-1 text-sm text-gray-500">
              محتوای صفحه و تنظیمات انتشار را مدیریت کنید.
            </p>
          </div>
        </div>

        {mode === "edit" && initialData && (
          <Link
            href={`/${initialData.slug}`}
            target="_blank"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-600 hover:bg-gray-50"
          >
            <Eye size={17} />
            مشاهده صفحه
          </Link>
        )}
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_320px]"
      >
        {/* Main content */}
        <div className="space-y-5">
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
            <h2 className="font-semibold text-gray-800">محتوای صفحه</h2>

            <div className="mt-5 space-y-5">
              <Field label="عنوان صفحه" required>
                <input
                  value={title}
                  onChange={(event) => handleTitleChange(event.target.value)}
                  placeholder="عنوان صفحه را وارد کنید"
                  className="form-input"
                />
              </Field>

              <Field label="نامک صفحه" required>
                <input
                  value={slug}
                  onChange={(event) => setSlug(event.target.value)}
                  placeholder="page-slug"
                  dir="ltr"
                  className="form-input text-left"
                />
                <p className="mt-2 text-xs text-gray-400">
                  آدرس صفحه در سایت: /{slug || "page-slug"}
                </p>
              </Field>

              <Field label="خلاصه صفحه">
                <textarea
                  value={excerpt}
                  onChange={(event) => setExcerpt(event.target.value)}
                  rows={3}
                  placeholder="توضیح کوتاهی درباره محتوای صفحه..."
                  className="form-input resize-y"
                />
              </Field>

              <Field label="محتوای صفحه" required>
                <textarea
                  value={content}
                  onChange={(event) => setContent(event.target.value)}
                  rows={14}
                  placeholder="محتوای صفحه را وارد کنید..."
                  className="form-input resize-y leading-8"
                />
                <p className="mt-2 text-xs text-gray-400">
                  این نسخه از ویرایشگر متنی ساده استفاده می‌کند. ویرایشگر
                  حرفه‌ای و پشتیبانی از تصاویر و قالب‌بندی در مرحله بعد قابل
                  اضافه شدن است.
                </p>
              </Field>
            </div>
          </section>

          {/* SEO */}
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
            <h2 className="font-semibold text-gray-800">تنظیمات سئو (SEO)</h2>

            <div className="mt-5 space-y-5">
              <Field label="عنوان متا">
                <input
                  value={metaTitle}
                  onChange={(event) => setMetaTitle(event.target.value)}
                  placeholder="عنوانی که در نتایج جست‌وجو نمایش داده می‌شود"
                  className="form-input"
                />
                <p className="mt-1 text-left text-xs text-gray-400" dir="ltr">
                  {metaTitle.length} / 60
                </p>
              </Field>

              <Field label="توضیحات متا">
                <textarea
                  value={metaDescription}
                  onChange={(event) => setMetaDescription(event.target.value)}
                  rows={3}
                  placeholder="توضیح کوتاه برای موتورهای جست‌وجو..."
                  className="form-input resize-y"
                />
                <p className="mt-1 text-left text-xs text-gray-400" dir="ltr">
                  {metaDescription.length} / 160
                </p>
              </Field>
            </div>
          </section>
        </div>

        {/* Sidebar settings */}
        <aside className="space-y-5">
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
            <h2 className="font-semibold text-gray-800">انتشار</h2>

            <div className="mt-5 space-y-4">
              <Field label="وضعیت صفحه">
                <select
                  value={status}
                  onChange={(event) =>
                    setStatus(event.target.value as CmsPageStatus)
                  }
                  className="form-input"
                >
                  <option value="draft">پیش‌نویس</option>
                  <option value="published">منتشرشده</option>
                  <option value="scheduled">زمان‌بندی‌شده</option>
                </select>
              </Field>

              {status === "scheduled" && (
                <Field label="تاریخ انتشار">
                  <input
                    type="date"
                    value={publishDate}
                    onChange={(event) => setPublishDate(event.target.value)}
                    className="form-input"
                    dir="ltr"
                  />
                </Field>
              )}

              <Field label="نویسنده">
                <input
                  value={author}
                  onChange={(event) => setAuthor(event.target.value)}
                  className="form-input"
                  placeholder="نام نویسنده"
                />
              </Field>
            </div>
          </section>

          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
            <h2 className="font-semibold text-gray-800">نمایش در سایت</h2>

            <label className="mt-4 flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={showInMenu}
                onChange={(event) => setShowInMenu(event.target.checked)}
                className="mt-1 h-4 w-4 accent-[#123f35]"
              />
              <span>
                <span className="block text-sm font-medium text-gray-700">
                  نمایش در منوی سایت
                </span>
                <span className="mt-1 block text-xs leading-5 text-gray-400">
                  این گزینه مشخص می‌کند صفحه در منوی سایت نمایش داده شود یا نه.
                </span>
              </span>
            </label>
          </section>

          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
            <h2 className="font-semibold text-gray-800">آدرس صفحه</h2>
            <p
              className="mt-3 break-all rounded-xl bg-[#f8f8f5] p-3 text-sm text-gray-500"
              dir="ltr"
            >
              /{slug || "page-slug"}
            </p>
          </section>
        </aside>

        {/* Feedback */}
        <div className="space-y-3 xl:col-span-2">
          {notice && (
            <div className="rounded-xl border border-[#dce8d5] bg-[#edf4e9] p-4 text-sm leading-7 text-[#456b3d]">
              {notice}
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Link
              href="/admin/pages"
              className="rounded-xl border border-[#eae9e3] px-5 py-3 text-center text-sm text-gray-600 hover:bg-gray-50"
            >
              انصراف
            </Link>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3 text-sm font-medium text-white hover:bg-[#1b5547]"
            >
              <Save size={17} />
              {mode === "create" ? "ایجاد صفحه" : "ذخیره تغییرات"}
            </button>
          </div>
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
          background: white;
          transition: border-color 150ms ease;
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
