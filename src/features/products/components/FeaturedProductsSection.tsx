import { Suspense } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { getFeaturedProducts } from "../api/products.api";

import SectionHeading from "@/features/shared/components/SectionHeading";

import ProductGrid from "./ProductGrid";

/**
 * Fetches featured products from the public products API.
 *
 * This async component is responsible only for data fetching.
 * Rendering and error handling are delegated to separate components.
 *
 * @returns The featured products section.
 */
export default function FeaturedProductsSection() {
  return (
    <Suspense fallback={<FeaturedProductsSkeleton />}>
      <FeaturedProductsContent />
    </Suspense>
  );
}

/**
 * Loads featured products and renders the corresponding section.
 *
 * @returns The featured products content.
 * @throws Any API error so that the nearest error boundary can handle it.
 */
async function FeaturedProductsContent() {
  const { items } = await getFeaturedProducts({
    page: 1,
    limit: 4,
  });

  return (
    <section id="products" className="pb-9 pt-9 sm:pb-12 sm:pt-11">
      <SectionHeading
        title="محصولات منتخب"
        description="پرفروش‌ترین‌ها را از دست ندهید"
        leaf
      />

      {items.length > 0 ? (
        <div className="relative">
          <ProductGrid products={items} />

          <button
            type="button"
            aria-label="محصولات قبلی"
            className="absolute -right-5 top-1/2 hidden size-8 -translate-y-1/2 place-items-center rounded-full bg-[#f7f6f1] shadow-sm lg:grid"
          >
            <ChevronRight size={19} />
          </button>

          <button
            type="button"
            aria-label="محصولات بعدی"
            className="absolute -left-5 top-1/2 hidden size-8 -translate-y-1/2 place-items-center rounded-full bg-[#f7f6f1] shadow-sm lg:grid"
          >
            <ChevronLeft size={19} />
          </button>
        </div>
      ) : (
        <p className="rounded-xl bg-[#f8f8f4] px-4 py-6 text-center text-sm text-[#777970]">
          هنوز محصول منتخبی برای نمایش ثبت نشده است.
        </p>
      )}
    </section>
  );
}

/**
 * Displays a loading placeholder while featured products are loading.
 *
 * @returns The featured products skeleton.
 */
function FeaturedProductsSkeleton() {
  return (
    <section className="animate-pulse pb-9 pt-9 sm:pb-12 sm:pt-11">
      <div className="mb-5 space-y-2">
        <div className="h-6 w-36 rounded bg-[#edf4e9]" />
        <div className="h-4 w-52 rounded bg-[#edf4e9]" />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-xl border border-[#f0efeb] bg-white p-3"
          >
            <div className="h-32 rounded-lg bg-[#edf4e9]" />
            <div className="mt-3 h-4 w-3/4 rounded bg-[#edf4e9]" />
            <div className="mt-2 h-3 w-1/2 rounded bg-[#edf4e9]" />
            <div className="mt-4 h-4 w-2/3 rounded bg-[#edf4e9]" />
          </div>
        ))}
      </div>
    </section>
  );
}
