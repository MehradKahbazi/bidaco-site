import Link from "next/link";
import { Suspense } from "react";
import { Search, ArrowRight, PackageSearch } from "lucide-react";

import { products } from "@/features/products/data/products";
import ProductCard from "@/features/products/components/ProductCard";

type SearchPageProps = {
  searchParams: Promise<{
    q?: string;
    sort?: string;
  }>;
};

function normalizeText(value: string) {
  return value.replace(/[ي]/g, "ی").replace(/[ك]/g, "ک").trim().toLowerCase();
}

function getPrice(price: string) {
  const digits = price
    .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
    .replace(/[^\d]/g, "");

  return Number(digits);
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  return (
    <Suspense fallback={<SearchPageFallback />}>
      <SearchPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function SearchPageContent({ searchParams }: SearchPageProps) {
  const { q = "", sort = "popular" } = await searchParams;

  const query = normalizeText(q);

  let results = products.filter((product) => {
    const searchableText = normalizeText(
      `${product.title} ${product.subtitle}`,
    );

    return searchableText.includes(query);
  });

  if (sort === "price-asc") {
    results = [...results].sort(
      (a, b) => getPrice(a.price) - getPrice(b.price),
    );
  }

  if (sort === "price-desc") {
    results = [...results].sort(
      (a, b) => getPrice(b.price) - getPrice(a.price),
    );
  }

  if (sort === "rating") {
    results = [...results].sort(
      (a, b) =>
        Number(b.rating.replace(",", ".")) - Number(a.rating.replace(",", ".")),
    );
  }

  return (
    <main className="min-h-screen bg-[#fffefb] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-sm text-[#78936e] hover:text-[#123f35]"
        >
          <ArrowRight size={16} />
          بازگشت به صفحه اصلی
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-extrabold text-[#123f35] sm:text-3xl">
            نتایج جستجو
          </h1>

          {query ? (
            <p className="mt-3 text-sm text-[#858d87]">
              نتایج جستجو برای «{q}»<span className="mx-2">•</span>
              {results.length} محصول پیدا شد
            </p>
          ) : (
            <p className="mt-3 text-sm text-[#858d87]">
              محصول موردنظرت رو جستجو کن.
            </p>
          )}
        </div>

        <form
          action="/search"
          method="GET"
          className="mb-8 flex flex-col gap-3 sm:flex-row"
        >
          <div className="relative flex-1">
            <Search
              size={19}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#78936e]"
            />

            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="نام محصول موردنظرت رو وارد کن..."
              className="h-12 w-full rounded-xl border border-[#eae9e3] bg-white pr-11 pl-4 text-sm outline-none transition focus:border-[#78936e]"
            />
          </div>

          <button
            type="submit"
            className="h-12 rounded-xl bg-[#123f35] px-8 text-sm font-bold text-white transition hover:bg-[#1b5b45]"
          >
            جستجو
          </button>
        </form>

        {query && results.length > 0 && (
          <div className="mb-6 flex items-center justify-between gap-3">
            <span className="text-sm text-[#858d87]">محصولات پیدا شده</span>

            <form action="/search" method="GET">
              <input type="hidden" name="q" value={q} />

              <select
                name="sort"
                defaultValue={sort}
                className="h-10 rounded-lg border border-[#eae9e3] bg-white px-3 text-xs text-[#123f35] outline-none"
              >
                <option value="popular">محبوب‌ترین</option>
                <option value="rating">بالاترین امتیاز</option>
                <option value="price-asc">ارزان‌ترین</option>
                <option value="price-desc">گران‌ترین</option>
              </select>

              <button
                type="submit"
                className="mr-2 rounded-lg bg-[#edf4e9] px-3 py-2 text-xs font-bold text-[#123f35]"
              >
                اعمال
              </button>
            </form>
          </div>
        )}

        {results.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {results.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#dfe5dc] bg-white px-5 text-center">
            <div className="mb-4 grid size-16 place-items-center rounded-full bg-[#edf4e9]">
              <PackageSearch size={30} className="text-[#78936e]" />
            </div>

            <h2 className="text-lg font-bold text-[#123f35]">
              محصولی پیدا نشد!
            </h2>

            <p className="mt-2 max-w-sm text-sm leading-7 text-[#858d87]">
              {query
                ? `محصولی با عبارت «${q}» پیدا نکردیم. عبارت دیگری رو امتحان کن.`
                : "برای مشاهده محصولات، ابتدا عبارت موردنظرت رو جستجو کن."}
            </p>

            <Link
              href="/categories"
              className="mt-6 rounded-xl bg-[#123f35] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1b5b45]"
            >
              مشاهده دسته‌بندی‌ها
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

function SearchPageFallback() {
  return (
    <main className="min-h-screen animate-pulse bg-[#fffefb] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-4 w-40 rounded bg-[#edf4e9]" />

        <div className="mb-8 mt-8 space-y-4">
          <div className="h-9 w-48 rounded bg-[#edf4e9]" />
          <div className="h-5 w-64 rounded bg-[#edf4e9]" />
        </div>

        <div className="mb-8 h-12 rounded-xl bg-[#edf4e9]" />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="aspect-[4/5] rounded-2xl bg-[#edf4e9]"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
