"use client";

import { useState } from "react";
import type { ReactNode, FormEvent } from "react";
import Link from "next/link";
import { ArrowRight, Save, Image as ImageIcon } from "lucide-react";
import type {
  AdminBanner,
  BannerPlacement,
  BannerStatus,
} from "../types/banner.types";

type BannerFormProps = {
  mode: "create" | "edit";
  initialData?: AdminBanner;
};

export default function BannerForm({ mode, initialData }: BannerFormProps) {
  const [title, setTitle] = useState(initialData?.title ?? "");
  const [description, setDescription] = useState(
    initialData?.description ?? "",
  );
  const [desktopImage, setDesktopImage] = useState(
    initialData?.desktopImage ?? "",
  );
  const [mobileImage, setMobileImage] = useState(
    initialData?.mobileImage ?? "",
  );
  const [link, setLink] = useState(initialData?.link ?? "");
  const [placement, setPlacement] = useState<BannerPlacement>(
    initialData?.placement ?? "hero",
  );
  const [status, setStatus] = useState<BannerStatus>(
    initialData?.status ?? "inactive",
  );
  const [sortOrder, setSortOrder] = useState(
    String(initialData?.sortOrder ?? 1),
  );
  const [startDate, setStartDate] = useState(
    initialData?.startsAt?.slice(0, 10) ?? "",
  );
  const [endDate, setEndDate] = useState(
    initialData?.endsAt?.slice(0, 10) ?? "",
  );
  const [notice, setNotice] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) {
      setNotice("عنوان بنر را وارد کنید.");
      return;
    }

    if (!desktopImage.trim()) {
      setNotice("مسیر تصویر دسکتاپ را وارد کنید.");
      return;
    }

    if (!mobileImage.trim()) {
      setNotice("مسیر تصویر موبایل را وارد کنید.");
      return;
    }

    if (!link.trim()) {
      setNotice("لینک مقصد بنر را وارد کنید.");
      return;
    }

    if (!/^(\/|https?:\/\/)/i.test(link.trim())) {
      setNotice("لینک مقصد باید با / یا آدرس کامل HTTP شروع شود.");
      return;
    }

    if (!Number.isInteger(Number(sortOrder)) || Number(sortOrder) < 1) {
      setNotice("ترتیب نمایش باید یک عدد صحیح مثبت باشد.");
      return;
    }

    if (startDate && endDate && endDate < startDate) {
      setNotice("تاریخ پایان نمی‌تواند قبل از تاریخ شروع باشد.");
      return;
    }

    if (status === "scheduled" && (!startDate || !endDate)) {
      setNotice("برای بنر زمان‌بندی‌شده، تاریخ شروع و پایان لازم است.");
      return;
    }

    setNotice(
      mode === "create"
        ? "بنر به‌صورت نمایشی ثبت شد. برای ذخیره دائمی باید API متصل شود."
        : "تغییرات بنر به‌صورت نمایشی ثبت شد. برای ذخیره دائمی باید API متصل شود.",
    );
  };

  return (
    <div className="space-y-6" dir="rtl">
      {/* Heading */}
      <div className="flex items-center gap-3">
        <Link
          href="/admin/banners"
          className="rounded-xl border border-[#eae9e3] bg-white p-2.5 text-gray-500 hover:bg-gray-50"
        >
          <ArrowRight size={19} />
        </Link>

        <div>
          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            {mode === "create" ? "ایجاد بنر جدید" : "ویرایش بنر"}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            اطلاعات و تنظیمات نمایش بنر را وارد کنید.
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-5 xl:grid-cols-[1fr_320px]"
      >
        {/* Main fields */}
        <div className="space-y-5">
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
            <h2 className="font-semibold text-gray-800">اطلاعات بنر</h2>

            <div className="mt-5 space-y-5">
              <Field label="عنوان بنر" required>
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  placeholder="عنوان بنر را وارد کنید"
                  className="form-input"
                />
              </Field>

              <Field label="توضیحات">
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={3}
                  placeholder="توضیح کوتاهی درباره بنر..."
                  className="form-input resize-y"
                />
              </Field>

              <Field label="لینک مقصد" required>
                <input
                  value={link}
                  onChange={(event) => setLink(event.target.value)}
                  placeholder="/products یا https://example.com"
                  dir="ltr"
                  className="form-input text-left"
                />
                <p className="mt-2 text-xs text-gray-400">
                  کاربر پس از کلیک روی بنر به این آدرس منتقل می‌شود.
                </p>
              </Field>
            </div>
          </section>

          {/* Images */}
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <ImageIcon size={19} className="text-[#78936e]" />
              <h2 className="font-semibold text-gray-800">تصاویر بنر</h2>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              <ImagePathField
                label="تصویر دسکتاپ"
                value={desktopImage}
                onChange={setDesktopImage}
                placeholder="/banners/hero-desktop.jpg"
              />

              <ImagePathField
                label="تصویر موبایل"
                value={mobileImage}
                onChange={setMobileImage}
                placeholder="/banners/hero-mobile.jpg"
              />
            </div>

            <p className="mt-4 rounded-xl bg-[#f8f8f5] p-3 text-xs leading-6 text-gray-500">
              در این نسخه مسیر فایل وارد می‌شود و آپلود واقعی وجود ندارد.
              فایل‌ها باید از قبل در پوشه public قرار گرفته باشند.
            </p>
          </section>

          {/* Preview */}
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
            <h2 className="font-semibold text-gray-800">پیش‌نمایش تصاویر</h2>

            <div className="mt-4 space-y-4">
              <PreviewImage
                label="نمای دسکتاپ"
                src={desktopImage}
                aspect="aspect-[16/5]"
              />
              <PreviewImage
                label="نمای موبایل"
                src={mobileImage}
                aspect="aspect-[4/5]"
              />
            </div>
          </section>
        </div>

        {/* Sidebar */}
        <aside className="space-y-5">
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
            <h2 className="font-semibold text-gray-800">تنظیمات نمایش</h2>

            <div className="mt-5 space-y-4">
              <Field label="جایگاه بنر">
                <select
                  value={placement}
                  onChange={(event) =>
                    setPlacement(event.target.value as BannerPlacement)
                  }
                  className="form-input"
                >
                  <option value="hero">بنر اصلی</option>
                  <option value="middle">بخش میانی</option>
                  <option value="bottom">بخش پایینی</option>
                  <option value="sidebar">سایدبار</option>
                </select>
              </Field>

              <Field label="ترتیب نمایش">
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                  className="form-input"
                  dir="ltr"
                />
              </Field>

              <Field label="وضعیت">
                <select
                  value={status}
                  onChange={(event) =>
                    setStatus(event.target.value as BannerStatus)
                  }
                  className="form-input"
                >
                  <option value="active">فعال</option>
                  <option value="inactive">غیرفعال</option>
                  <option value="scheduled">زمان‌بندی‌شده</option>
                </select>
              </Field>
            </div>
          </section>

          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
            <h2 className="font-semibold text-gray-800">زمان نمایش</h2>

            <div className="mt-5 space-y-4">
              <Field label="تاریخ شروع">
                <input
                  type="date"
                  value={startDate}
                  onChange={(event) => setStartDate(event.target.value)}
                  className="form-input"
                  dir="ltr"
                />
              </Field>

              <Field label="تاریخ پایان">
                <input
                  type="date"
                  value={endDate}
                  onChange={(event) => setEndDate(event.target.value)}
                  className="form-input"
                  dir="ltr"
                />
              </Field>

              <p className="text-xs leading-6 text-gray-400">
                برای وضعیت زمان‌بندی‌شده، وارد کردن هر دو تاریخ الزامی است.
              </p>
            </div>
          </section>
        </aside>

        {/* Feedback and actions */}
        <div className="space-y-3 xl:col-span-2">
          {notice && (
            <div className="rounded-xl border border-[#dce8d5] bg-[#edf4e9] p-4 text-sm leading-7 text-[#456b3d]">
              {notice}
            </div>
          )}

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Link
              href="/admin/banners"
              className="rounded-xl border border-[#eae9e3] px-5 py-3 text-center text-sm text-gray-600 hover:bg-gray-50"
            >
              انصراف
            </Link>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3 text-sm font-medium text-white hover:bg-[#1b5547]"
            >
              <Save size={17} />
              {mode === "create" ? "ایجاد بنر" : "ذخیره تغییرات"}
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

function ImagePathField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <Field label={label} required>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        dir="ltr"
        className="form-input text-left"
      />

      <div className="mt-3 aspect-[16/7] overflow-hidden rounded-xl bg-[#f8f8f5]">
        {value ? (
          <img
            src={value}
            alt={label}
            className="h-full w-full object-cover"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-300">
            <ImageIcon size={30} />
          </div>
        )}
      </div>
    </Field>
  );
}

function PreviewImage({
  label,
  src,
  aspect,
}: {
  label: string;
  src: string;
  aspect: string;
}) {
  return (
    <div>
      <p className="mb-2 text-xs text-gray-500">{label}</p>
      <div className={`overflow-hidden rounded-xl bg-[#f8f8f5] ${aspect}`}>
        {src ? (
          <img
            src={src}
            alt={label}
            className="h-full w-full object-cover"
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="flex h-full items-center justify-center text-gray-300">
            <ImageIcon size={30} />
          </div>
        )}
      </div>
    </div>
  );
}
