import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, LayoutGrid } from "lucide-react";

import { getCategories } from "@/features/categories/api/categories.api";

/**
 * Renders the categories route with a Suspense boundary.
 *
 * @returns The categories page.
 */
export default function CategoriesPage() {
  return (
    <Suspense fallback={<CategoriesPageSkeleton />}>
      <CategoriesPageContent />
    </Suspense>
  );
}

/**
 * Fetches and displays all active categories.
 *
 * @returns The categories page content.
 */
async function CategoriesPageContent() {
  let categories;

  try {
    categories = await getCategories();
  } catch {
    return (
      <main dir="rtl" className="min-h-screen bg-[#fffefb]">
        <CategoriesHero />

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <CategoriesSectionHeading count={0} />

          <p className="rounded-2xl border border-dashed border-[#d9ded4] bg-[#f8f8f4] px-5 py-14 text-center text-sm text-[#777970]">
            دریافت دسته‌بندی‌ها با مشکل مواجه شد. لطفاً کمی بعد دوباره تلاش
            کنید.
          </p>
        </section>
      </main>
    );
  }

  return (
    <main dir="rtl" className="min-h-screen bg-[#fffefb]">
      <CategoriesHero />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <CategoriesSectionHeading count={categories.length} />

        {categories.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                href={`/category/${category.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#eae9e3] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#cbd9c7] hover:shadow-lg hover:shadow-[#123f35]/5"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#edf4e9]">
                  <Image
                    src={category.image || "/images/cat-copy.jpg"}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    unoptimized
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-3.5 sm:p-5">
                  <h3 className="font-bold text-[#123f35] transition group-hover:text-[#78936e] sm:text-base">
                    {category.name}
                  </h3>

                  {category.description && (
                    <p className="mt-2 hidden text-xs leading-6 text-gray-500 sm:line-clamp-2 sm:block">
                      {category.description}
                    </p>
                  )}

                  <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#f0f0eb] pt-3">
                    <span className="text-[11px] text-gray-400 sm:text-xs">
                      مشاهده دسته‌بندی
                    </span>

                    <span className="flex size-7 items-center justify-center rounded-full bg-[#edf4e9] text-[#123f35] transition group-hover:bg-[#123f35] group-hover:text-white">
                      <ArrowLeft size={15} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-[#d9ded4] bg-[#f8f8f4] px-5 py-14 text-center text-sm text-[#777970]">
            هنوز دسته‌بندی فعالی ثبت نشده است.
          </p>
        )}
      </section>
    </main>
  );
}

/**
 * Displays the introductory hero section of the categories page.
 *
 * @returns The categories page hero section.
 */
function CategoriesHero() {
  return (
    <section className="bg-[#edf4e9]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#123f35]">
            <LayoutGrid size={17} />
            دسته‌بندی محصولات
          </span>

          <h1 className="mt-5 text-3xl font-black leading-relaxed text-[#123f35] sm:text-4xl">
            از کجا شروع کنیم؟
          </h1>

          <p className="mt-3 max-w-xl text-sm leading-8 text-gray-600 sm:text-base">
            دسته‌بندی موردنظرت را انتخاب کن و محصولات مرتبط را در بیداکو ببین.
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * Displays the categories section heading and active category count.
 *
 * @param props - Heading component properties.
 * @param props.count - Number of active categories.
 * @returns The categories section heading.
 */
function CategoriesSectionHeading({ count }: { count: number }) {
  return (
    <div className="mb-7 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-xl font-black text-[#123f35]">همه دسته‌بندی‌ها</h2>

        <p className="mt-2 text-sm text-gray-500">
          دسته‌بندی مناسب محصولات موردنظرت را پیدا کن.
        </p>
      </div>

      <span className="hidden rounded-full bg-[#f4f5f0] px-4 py-2 text-xs font-medium text-gray-500 sm:inline-flex">
        {new Intl.NumberFormat("fa-IR").format(count)} دسته‌بندی
      </span>
    </div>
  );
}

/**
 * Displays a loading skeleton while category data is being fetched.
 *
 * @returns The categories page loading skeleton.
 */
function CategoriesPageSkeleton() {
  return (
    <main
      dir="rtl"
      className="mx-auto min-h-screen max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="h-48 rounded-3xl bg-[#edf4e9] sm:h-56" />

      <div className="mb-7 mt-10 space-y-3">
        <div className="h-6 w-40 rounded bg-[#edf4e9]" />
        <div className="h-4 w-64 rounded bg-[#edf4e9]" />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-[#eae9e3]"
          >
            <div className="aspect-[4/3] bg-[#edf4e9]" />
            <div className="space-y-3 p-5">
              <div className="h-4 w-2/3 rounded bg-[#edf4e9]" />
              <div className="h-3 w-full rounded bg-[#edf4e9]" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
