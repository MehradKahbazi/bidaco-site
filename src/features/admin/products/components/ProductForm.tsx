"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ImagePlus, Save, Eye, X } from "lucide-react";

import type { AdminProduct, AdminProductStatus } from "../types/product.types";

type ProductFormProps = {
  initialProduct?: AdminProduct;
};

type ProductFormValues = {
  title: string;
  slug: string;
  sku: string;
  category: string;
  price: string;
  stock: string;
  status: AdminProductStatus;
  image: string;
  description: string;
};

const categories = [
  "کاغذ تحریر",
  "کاغذ رنگی",
  "کاغذ اداری",
  "کاغذ بسته‌بندی",
  "مقوا",
  "کاغذ گلاسه",
  "پاکت",
];

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9]";

const labelClass = "mb-2 block text-sm font-medium text-gray-700";

function createInitialValues(product?: AdminProduct): ProductFormValues {
  return {
    title: product?.title ?? "",
    slug: product?.slug ?? "",
    sku: product?.sku ?? "",
    category: product?.category ?? "",
    price: product ? String(product.price) : "",
    stock: product ? String(product.stock) : "",
    status: product?.status ?? "draft",
    image: product?.image ?? "",
    description: "",
  };
}

export default function ProductForm({ initialProduct }: ProductFormProps) {
  const router = useRouter();

  const isEditing = Boolean(initialProduct);

  const [values, setValues] = useState<ProductFormValues>(() =>
    createInitialValues(initialProduct),
  );

  const [notice, setNotice] = useState("");

  const updateField = <K extends keyof ProductFormValues>(
    field: K,
    value: ProductFormValues[K],
  ) => {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setNotice(
      isEditing
        ? "فرم ویرایش محصول با موفقیت بررسی شد. اتصال ذخیره‌سازی هنوز انجام نشده است."
        : "فرم محصول جدید با موفقیت بررسی شد. اتصال ذخیره‌سازی هنوز انجام نشده است.",
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/products"
            className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#123f35]"
          >
            <ArrowRight size={16} />
            بازگشت به محصولات
          </Link>

          <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
            {isEditing ? "ویرایش محصول" : "افزودن محصول جدید"}
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            اطلاعات محصول را در بخش‌های زیر وارد کن.
          </p>
        </div>

        {initialProduct && (
          <span className="rounded-lg bg-[#f6f6f1] px-3 py-2 text-xs text-gray-500">
            شناسه: {initialProduct.id}
          </span>
        )}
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
            className="shrink-0"
          >
            <X size={18} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Main fields */}
        <div className="space-y-6 xl:col-span-2">
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
            <h2 className="mb-5 font-bold text-gray-800">اطلاعات عمومی</h2>

            <div className="space-y-5">
              <div>
                <label htmlFor="title" className={labelClass}>
                  نام محصول <span className="text-red-500">*</span>
                </label>
                <input
                  id="title"
                  required
                  value={values.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  placeholder="مثلاً کاغذ تحریر A4"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="slug" className={labelClass}>
                  آدرس محصول (Slug)
                </label>
                <input
                  id="slug"
                  dir="ltr"
                  value={values.slug}
                  onChange={(e) => updateField("slug", e.target.value)}
                  placeholder="a4-paper"
                  className={`${inputClass} text-left`}
                />
              </div>

              <div>
                <label htmlFor="description" className={labelClass}>
                  توضیحات محصول
                </label>
                <textarea
                  id="description"
                  rows={5}
                  value={values.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  placeholder="توضیحات و مشخصات محصول..."
                  className={`${inputClass} resize-y`}
                />
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
            <h2 className="mb-5 font-bold text-gray-800">قیمت و موجودی</h2>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="price" className={labelClass}>
                  قیمت (تومان) <span className="text-red-500">*</span>
                </label>
                <input
                  id="price"
                  type="number"
                  min="0"
                  required
                  value={values.price}
                  onChange={(e) => updateField("price", e.target.value)}
                  placeholder="250000"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="stock" className={labelClass}>
                  تعداد موجودی <span className="text-red-500">*</span>
                </label>
                <input
                  id="stock"
                  type="number"
                  min="0"
                  required
                  value={values.stock}
                  onChange={(e) => updateField("stock", e.target.value)}
                  placeholder="100"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="sku" className={labelClass}>
                  کد محصول (SKU)
                </label>
                <input
                  id="sku"
                  dir="ltr"
                  value={values.sku}
                  onChange={(e) => updateField("sku", e.target.value)}
                  placeholder="PAP-A4-001"
                  className={`${inputClass} text-left`}
                />
              </div>

              <div>
                <label htmlFor="category" className={labelClass}>
                  دسته‌بندی <span className="text-red-500">*</span>
                </label>
                <select
                  id="category"
                  required
                  value={values.category}
                  onChange={(e) => updateField("category", e.target.value)}
                  className={inputClass}
                >
                  <option value="">انتخاب دسته‌بندی</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
            <h2 className="mb-5 font-bold text-gray-800">تصویر محصول</h2>

            <div>
              <label htmlFor="image" className={labelClass}>
                مسیر تصویر
              </label>
              <input
                id="image"
                dir="ltr"
                value={values.image}
                onChange={(e) => updateField("image", e.target.value)}
                placeholder="/images/product-copy.jpg"
                className={`${inputClass} text-left`}
              />
              <p className="mt-2 text-xs leading-6 text-gray-400">
                فعلاً مسیر تصویر را از فایل‌های موجود در پوشه public وارد کن.
              </p>
            </div>

            {values.image ? (
              <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#eae9e3] p-3">
                <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f6f6f1]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={values.image}
                    alt={values.title || "تصویر محصول"}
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
              <div className="mt-4 flex min-h-32 flex-col items-center justify-center rounded-xl border border-dashed border-[#d8ddd3] bg-[#fafbf8] text-gray-400">
                <ImagePlus size={28} />
                <span className="mt-2 text-xs">
                  هنوز تصویری انتخاب نشده است
                </span>
              </div>
            )}
          </section>
        </div>

        {/* Sidebar fields */}
        <div className="space-y-6">
          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
            <h2 className="mb-5 font-bold text-gray-800">وضعیت انتشار</h2>

            <label htmlFor="status" className={labelClass}>
              وضعیت محصول
            </label>
            <select
              id="status"
              value={values.status}
              onChange={(e) =>
                updateField("status", e.target.value as AdminProductStatus)
              }
              className={inputClass}
            >
              <option value="draft">پیش‌نویس</option>
              <option value="published">منتشر شده</option>
              <option value="archived">بایگانی شده</option>
            </select>

            <p className="mt-3 text-xs leading-6 text-gray-400">
              وضعیت انتشار در این مرحله فقط در فرم نگهداری می‌شود.
            </p>
          </section>

          <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
            <h2 className="mb-4 font-bold text-gray-800">خلاصه محصول</h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between gap-3">
                <span className="text-gray-500">نام محصول</span>
                <span className="max-w-[60%] truncate font-medium text-gray-700">
                  {values.title || "—"}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">قیمت</span>
                <span className="font-medium text-gray-700">
                  {values.price
                    ? `${Number(values.price).toLocaleString("fa-IR")} تومان`
                    : "—"}
                </span>
              </div>

              <div className="flex justify-between gap-3">
                <span className="text-gray-500">موجودی</span>
                <span className="font-medium text-gray-700">
                  {values.stock
                    ? Number(values.stock).toLocaleString("fa-IR")
                    : "—"}
                </span>
              </div>
            </div>
          </section>

          <div className="flex flex-col gap-3">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#1b5548]"
            >
              <Save size={17} />
              {isEditing ? "ثبت تغییرات" : "ثبت محصول"}
            </button>

            <Link
              href="/admin/products"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#eae9e3] bg-white px-5 py-3.5 text-sm font-medium text-gray-600 transition hover:bg-[#f7f8f5]"
            >
              <Eye size={17} />
              انصراف
            </Link>
          </div>
        </div>
      </div>
    </form>
  );
}
