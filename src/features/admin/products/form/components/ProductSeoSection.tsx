"use client";

import { useState } from "react";
import { LoaderCircle, Save } from "lucide-react";

import { useAdminPermission } from "@/features/admin/contexts/AdminPermissionsContext";
import { useAdminProductSeo } from "../../hooks/useAdminProductSeo";

type ProductSeoSectionProps = {
  productId: number;
};

const inputClassName =
  "w-full rounded-lg border border-[#eae9e3] bg-white px-3 py-2.5 text-sm text-gray-700 outline-none transition focus:border-[#78936e] disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500";

const labelClassName = "mb-1.5 block text-sm font-medium text-gray-700";

/**
 * Renders and manages SEO metadata for an existing product.
 *
 * Users with seo.read can view metadata.
 * Users with seo.update can modify and save metadata.
 *
 * @param props - Product identifier.
 * @returns Product SEO settings section.
 */
export default function ProductSeoSection({
  productId,
}: ProductSeoSectionProps) {
  const canReadSeo = useAdminPermission("seo.read");
  const canUpdateSeo = useAdminPermission("seo.update");

  const { seo, isLoading, isSaving, error, notice, updateField, save } =
    useAdminProductSeo(productId, canReadSeo);

  const [structuredDataError, setStructuredDataError] = useState<string | null>(
    null,
  );

  if (!canReadSeo) {
    return null;
  }

  if (isLoading) {
    return (
      <section className="flex items-center justify-center gap-2 rounded-2xl border border-[#eae9e3] bg-white p-8 text-sm text-gray-500">
        <LoaderCircle size={18} className="animate-spin" />
        در حال دریافت تنظیمات SEO...
      </section>
    );
  }

  if (!seo) {
    return (
      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
        <h2 className="font-bold text-gray-800">تنظیمات SEO</h2>
        <p className="mt-3 text-sm text-red-600">
          {error || "دریافت اطلاعات SEO محصول ناموفق بود."}
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-6 rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <div>
        <h2 className="font-bold text-gray-800">تنظیمات SEO محصول</h2>
        <p className="mt-1 text-xs leading-6 text-gray-400">
          اطلاعاتی که موتورهای جستجو و شبکه‌های اجتماعی برای نمایش محصول استفاده
          می‌کنند.
        </p>

        {!canUpdateSeo && (
          <p className="mt-3 rounded-lg bg-gray-50 px-3 py-2 text-xs text-gray-500">
            شما فقط مجوز مشاهده تنظیمات SEO را دارید و امکان ویرایش آن‌ها برای
            شما فعال نیست.
          </p>
        )}
      </div>

      <fieldset disabled={!canUpdateSeo} className="min-w-0 space-y-6">
        <div className="grid grid-cols-1 gap-4">
          <div>
            <label className={labelClassName} htmlFor="product-meta-title">
              عنوان متا
            </label>
            <input
              id="product-meta-title"
              value={seo.metaTitle ?? ""}
              maxLength={255}
              onChange={(event) =>
                updateField("metaTitle", event.target.value || null)
              }
              placeholder="عنوان محصول برای موتورهای جستجو"
              className={inputClassName}
            />
            <p className="mt-1 text-left text-xs text-gray-400">
              {(seo.metaTitle ?? "").length} / 255
            </p>
          </div>

          <div>
            <label
              className={labelClassName}
              htmlFor="product-meta-description"
            >
              توضیحات متا
            </label>
            <textarea
              id="product-meta-description"
              value={seo.metaDescription ?? ""}
              rows={3}
              onChange={(event) =>
                updateField("metaDescription", event.target.value || null)
              }
              placeholder="توضیح کوتاه و جذاب درباره محصول"
              className={inputClassName}
            />
          </div>

          <div>
            <label className={labelClassName} htmlFor="product-canonical-url">
              آدرس Canonical
            </label>
            <input
              id="product-canonical-url"
              type="url"
              value={seo.canonicalUrl ?? ""}
              onChange={(event) =>
                updateField("canonicalUrl", event.target.value || null)
              }
              dir="ltr"
              placeholder="https://example.com/products/product-slug"
              className={inputClassName}
            />
          </div>
        </div>

        <div className="border-t border-[#eae9e3] pt-5">
          <h3 className="mb-4 text-sm font-bold text-gray-800">
            تنظیمات موتورهای جستجو
          </h3>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#eae9e3] p-3">
              <input
                type="checkbox"
                checked={seo.index}
                onChange={(event) => updateField("index", event.target.checked)}
                className="h-4 w-4 accent-[#315b3d]"
              />
              <span className="text-sm text-gray-700">
                اجازه ایندکس شدن محصول
              </span>
            </label>

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-[#eae9e3] p-3">
              <input
                type="checkbox"
                checked={seo.follow}
                onChange={(event) =>
                  updateField("follow", event.target.checked)
                }
                className="h-4 w-4 accent-[#315b3d]"
              />
              <span className="text-sm text-gray-700">
                اجازه دنبال کردن لینک‌ها
              </span>
            </label>
          </div>
        </div>

        <div className="space-y-4 border-t border-[#eae9e3] pt-5">
          <h3 className="text-sm font-bold text-gray-800">
            اطلاعات اشتراک‌گذاری در شبکه‌های اجتماعی
          </h3>

          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-gray-500">Open Graph</h4>

            <div>
              <label className={labelClassName} htmlFor="product-og-title">
                عنوان
              </label>
              <input
                id="product-og-title"
                value={seo.ogTitle ?? ""}
                maxLength={255}
                onChange={(event) =>
                  updateField("ogTitle", event.target.value || null)
                }
                className={inputClassName}
              />
            </div>

            <div>
              <label
                className={labelClassName}
                htmlFor="product-og-description"
              >
                توضیحات
              </label>
              <textarea
                id="product-og-description"
                rows={2}
                value={seo.ogDescription ?? ""}
                onChange={(event) =>
                  updateField("ogDescription", event.target.value || null)
                }
                className={inputClassName}
              />
            </div>

            <div>
              <label className={labelClassName} htmlFor="product-og-image">
                آدرس تصویر
              </label>
              <input
                id="product-og-image"
                type="url"
                dir="ltr"
                value={seo.ogImage ?? ""}
                onChange={(event) =>
                  updateField("ogImage", event.target.value || null)
                }
                placeholder="https://example.com/image.jpg"
                className={inputClassName}
              />
            </div>
          </div>

          <div className="space-y-3 border-t border-[#eae9e3] pt-4">
            <h4 className="text-xs font-semibold text-gray-500">Twitter</h4>

            <div>
              <label className={labelClassName} htmlFor="product-twitter-title">
                عنوان
              </label>
              <input
                id="product-twitter-title"
                value={seo.twitterTitle ?? ""}
                maxLength={255}
                onChange={(event) =>
                  updateField("twitterTitle", event.target.value || null)
                }
                className={inputClassName}
              />
            </div>

            <div>
              <label
                className={labelClassName}
                htmlFor="product-twitter-description"
              >
                توضیحات
              </label>
              <textarea
                id="product-twitter-description"
                rows={2}
                value={seo.twitterDescription ?? ""}
                onChange={(event) =>
                  updateField("twitterDescription", event.target.value || null)
                }
                className={inputClassName}
              />
            </div>

            <div>
              <label className={labelClassName} htmlFor="product-twitter-image">
                آدرس تصویر
              </label>
              <input
                id="product-twitter-image"
                type="url"
                dir="ltr"
                value={seo.twitterImage ?? ""}
                onChange={(event) =>
                  updateField("twitterImage", event.target.value || null)
                }
                placeholder="https://example.com/image.jpg"
                className={inputClassName}
              />
            </div>
          </div>
        </div>

        <div className="space-y-3 border-t border-[#eae9e3] pt-5">
          <div>
            <h3 className="text-sm font-bold text-gray-800">
              Structured Data Override
            </h3>

            <p className="mt-1 text-xs leading-6 text-gray-400">
              در صورت نیاز، داده ساختاریافته اختصاصی محصول را به فرمت JSON وارد
              کن. مقدار خالی به معنی استفاده از تنظیمات پیش‌فرض است.
            </p>
          </div>

          <textarea
            id="product-structured-data"
            dir="ltr"
            rows={10}
            spellCheck={false}
            defaultValue={
              seo.structuredDataOverride
                ? JSON.stringify(seo.structuredDataOverride, null, 2)
                : ""
            }
            onChange={() => setStructuredDataError(null)}
            onBlur={(event) => {
              const value = event.target.value.trim();

              if (!value) {
                updateField("structuredDataOverride", null);
                setStructuredDataError(null);
                return;
              }

              try {
                const parsed: unknown = JSON.parse(value);

                if (
                  typeof parsed !== "object" ||
                  parsed === null ||
                  Array.isArray(parsed)
                ) {
                  throw new Error("JSON must be an object");
                }

                updateField(
                  "structuredDataOverride",
                  parsed as Record<string, unknown>,
                );

                setStructuredDataError(null);
              } catch {
                setStructuredDataError(
                  "ساختار JSON معتبر نیست. لطفاً فرمت ورودی را بررسی کن.",
                );
              }
            }}
            placeholder={
              '{\n  "@context": "https://schema.org",\n  "@type": "Product"\n}'
            }
            className={`${inputClassName} font-mono text-xs leading-6`}
          />
        </div>
      </fieldset>

      {structuredDataError && (
        <p role="alert" className="text-sm text-red-600">
          {structuredDataError}
        </p>
      )}

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      {notice && (
        <p role="status" className="text-sm text-[#315b3d]">
          {notice}
        </p>
      )}

      {canUpdateSeo && (
        <div className="flex justify-end border-t border-[#eae9e3] pt-4">
          <button
            type="button"
            onClick={() => void save()}
            disabled={isSaving || structuredDataError !== null}
            className="inline-flex items-center gap-2 rounded-lg bg-[#123f35] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#1b5547] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSaving ? (
              <LoaderCircle size={16} className="animate-spin" />
            ) : (
              <Save size={16} />
            )}
            {isSaving ? "در حال ذخیره..." : "ذخیره تنظیمات SEO"}
          </button>
        </div>
      )}
    </section>
  );
}
