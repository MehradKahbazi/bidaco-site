import { Suspense } from "react";

import HeroSection from "@/features/home/components/HeroSection";
import BenefitsSection from "@/features/home/components/BenefitsSection";
import BulkPurchaseBanner from "@/features/home/components/BulkPurchaseBanner";

import { CategorySection } from "@/features/categories";
import { FeaturedProductsSection } from "@/features/products";

/**
 * Renders the storefront home page.
 *
 * @returns The home page content.
 */
export default function HomePage() {
  return (
    <main id="home" className="overflow-hidden">
      <HeroSection />

      <div className="mx-auto max-w-[1170px] px-4 sm:px-6">
        <Suspense fallback={<CategorySectionSkeleton />}>
          <CategorySection />
        </Suspense>

        <Suspense fallback={<FeaturedProductsSkeleton />}>
          <FeaturedProductsSection />
        </Suspense>
      </div>

      <BenefitsSection />

      <BulkPurchaseBanner />
    </main>
  );
}

/**
 * Displays a loading placeholder while categories are being fetched.
 *
 * @returns The category section skeleton.
 */
function CategorySectionSkeleton() {
  return (
    <section id="categories" className="animate-pulse pt-7">
      <div className="mb-5 space-y-2">
        <div className="h-6 w-36 rounded bg-[#edf4e9]" />
        <div className="h-4 w-52 rounded bg-[#edf4e9]" />
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-5">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="aspect-square rounded-[14px] bg-[#edf4e9]"
          />
        ))}
      </div>
    </section>
  );
}

/**
 * Displays a loading placeholder while featured products are being fetched.
 *
 * @returns The featured-products section skeleton.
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
