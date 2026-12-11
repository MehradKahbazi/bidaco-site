import Link from "next/link";

import ProductGrid from "../ProductGrid";

import type { ProductCatalogPageData } from "../../services/product-catalog-page.service";

type ProductCatalogPageProps = {
  data: ProductCatalogPageData;
};

/**
 * Builds a product catalog URL while preserving active filters.
 *
 * @param data - Current catalog page data.
 * @param page - Target page number.
 * @returns URL for the requested catalog page.
 */
function buildPageUrl(data: ProductCatalogPageData, page: number): string {
  const params = new URLSearchParams();

  params.set("page", String(page));
  params.set("sort", data.sort);

  if (data.query) {
    params.set("q", data.query);
  }

  if (data.minPrice !== undefined) {
    params.set("minPrice", String(data.minPrice));
  }

  if (data.maxPrice !== undefined) {
    params.set("maxPrice", String(data.maxPrice));
  }

  if (data.inStock) {
    params.set("inStock", "true");
  }

  return `/products?${params.toString()}`;
}

/**
 * Renders the public product catalog with server-side filters and pagination.
 *
 * @param props - Prepared catalog page data.
 * @returns Complete product catalog page.
 */
export default function ProductCatalogPage({ data }: ProductCatalogPageProps) {
  return (
    <main dir="rtl" className="min-h-screen bg-[#fffefb] pb-12 pt-8">
      <div className="mx-auto max-w-[1170px] px-4 sm:px-6">
        <header className="mb-8">
          <h1 className="text-2xl font-extrabold text-[#123f35] sm:text-3xl">
            همه محصولات بیداکو
          </h1>

          <p className="mt-3 text-sm leading-7 text-[#858d87]">
            محصولات فروشگاه را مشاهده و بر اساس قیمت، موجودی و ترتیب دلخواه مرتب
            کنید.
          </p>
        </header>

        <form
          action="/products"
          method="GET"
          className="mb-7 grid grid-cols-1 gap-4 rounded-2xl border border-[#eae9e3] bg-white p-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          <label className="text-xs text-[#777970] lg:col-span-2">
            جست‌وجوی محصول
            <input
              type="search"
              name="q"
              defaultValue={data.query}
              placeholder="نام محصول را وارد کنید"
              className="mt-2 h-11 w-full rounded-xl border border-[#eae9e3] px-3 text-sm text-[#303b32] outline-none focus:border-[#123f35]"
            />
          </label>

          <label className="text-xs text-[#777970]">
            حداقل قیمت
            <input
              type="number"
              name="minPrice"
              min="0"
              defaultValue={data.minPrice ?? ""}
              placeholder="از"
              className="mt-2 h-11 w-full rounded-xl border border-[#eae9e3] px-3 text-sm text-[#303b32] outline-none focus:border-[#123f35]"
            />
          </label>

          <label className="text-xs text-[#777970]">
            حداکثر قیمت
            <input
              type="number"
              name="maxPrice"
              min="0"
              defaultValue={data.maxPrice ?? ""}
              placeholder="تا"
              className="mt-2 h-11 w-full rounded-xl border border-[#eae9e3] px-3 text-sm text-[#303b32] outline-none focus:border-[#123f35]"
            />
          </label>

          <label className="text-xs text-[#777970]">
            مرتب‌سازی
            <select
              name="sort"
              defaultValue={data.sort}
              className="mt-2 h-11 w-full rounded-xl border border-[#eae9e3] bg-white px-3 text-sm text-[#303b32] outline-none focus:border-[#123f35]"
            >
              <option value="popular">محبوب‌ترین</option>
              <option value="newest">جدیدترین</option>
              <option value="rating">بالاترین امتیاز</option>
              <option value="price-asc">ارزان‌ترین</option>
              <option value="price-desc">گران‌ترین</option>
            </select>
          </label>

          <label className="flex cursor-pointer items-center gap-2 text-sm text-[#303b32] sm:col-span-2 lg:col-span-3">
            <input
              type="checkbox"
              name="inStock"
              value="true"
              defaultChecked={data.inStock}
              className="h-4 w-4 accent-[#123f35]"
            />
            فقط کالاهای موجود
          </label>

          <div className="flex items-center gap-2 lg:col-span-2">
            <button
              type="submit"
              className="min-h-11 flex-1 rounded-xl bg-[#123f35] px-4 text-sm font-semibold text-white transition hover:bg-[#1b5949]"
            >
              اعمال فیلترها
            </button>

            <Link
              href="/products"
              className="flex min-h-11 items-center justify-center rounded-xl border border-[#eae9e3] px-4 text-sm text-[#62675f] transition hover:bg-[#f8f8f4]"
            >
              پاک کردن
            </Link>
          </div>
        </form>

        {data.invalidPriceRange ? (
          <div className="rounded-2xl border border-[#eae9e3] bg-white px-5 py-12 text-center">
            <p className="font-semibold text-[#303b32]">
              محدوده قیمت معتبر نیست
            </p>
            <p className="mt-2 text-sm text-[#777970]">
              حداقل قیمت نباید بیشتر از حداکثر قیمت باشد.
            </p>
          </div>
        ) : data.hasError ? (
          <div className="rounded-2xl border border-dashed border-[#d9ded4] bg-white px-5 py-12 text-center">
            <p className="font-semibold text-[#303b32]">
              دریافت محصولات با خطا مواجه شد
            </p>
            <Link
              href="/products"
              className="mt-4 inline-flex rounded-xl bg-[#123f35] px-5 py-3 text-sm font-semibold text-white"
            >
              تلاش مجدد
            </Link>
          </div>
        ) : data.products.length > 0 ? (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-[#777970]">
                {new Intl.NumberFormat("fa-IR").format(data.total)} محصول پیدا
                شد
              </p>

              <span className="text-xs text-[#858d87]">
                صفحه {data.currentPage.toLocaleString("fa-IR")} از{" "}
                {data.totalPages.toLocaleString("fa-IR")}
              </span>
            </div>

            <ProductGrid products={data.products} />

            {data.totalPages > 1 && (
              <nav
                aria-label="صفحه‌بندی محصولات"
                className="mt-10 flex items-center justify-center gap-3"
              >
                {data.currentPage > 1 && (
                  <Link
                    href={buildPageUrl(data, data.currentPage - 1)}
                    className="rounded-xl border border-[#eae9e3] bg-white px-5 py-2.5 text-sm text-[#123f35] hover:bg-[#edf4e9]"
                  >
                    قبلی
                  </Link>
                )}

                <span className="text-sm text-[#777970]">
                  {data.currentPage.toLocaleString("fa-IR")} /{" "}
                  {data.totalPages.toLocaleString("fa-IR")}
                </span>

                {data.currentPage < data.totalPages && (
                  <Link
                    href={buildPageUrl(data, data.currentPage + 1)}
                    className="rounded-xl border border-[#eae9e3] bg-white px-5 py-2.5 text-sm text-[#123f35] hover:bg-[#edf4e9]"
                  >
                    بعدی
                  </Link>
                )}
              </nav>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#d9ded4] bg-white px-5 py-14 text-center">
            <p className="font-semibold text-[#303b32]">
              محصولی برای نمایش پیدا نشد
            </p>
            <p className="mt-2 text-sm text-[#777970]">
              فیلترها را تغییر دهید یا دوباره همه محصولات را مشاهده کنید.
            </p>
            <Link
              href="/products"
              className="mt-4 inline-flex rounded-xl bg-[#123f35] px-5 py-3 text-sm font-semibold text-white"
            >
              نمایش همه محصولات
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}
