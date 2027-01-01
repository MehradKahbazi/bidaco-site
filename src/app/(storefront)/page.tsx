import { Suspense } from "react";

import HeroSection from "@/features/home/components/HeroSection";
import BenefitsSection from "@/features/home/components/BenefitsSection";
import BulkPurchaseBanner from "@/features/home/components/BulkPurchaseBanner";
import PublicBannerSection from "@/features/home/components/PublicBannerSection";
import FeaturedProductsSkeleton from "@/features/home/components/FeaturedProductsSkeleton";

import { CategorySection } from "@/features/categories";
import CategorySectionSkeleton from "@/features/categories/components/CategorySectionSkeleton";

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

      <PublicBannerSection placement="middle" />

      <BenefitsSection />

      <BulkPurchaseBanner />

      <PublicBannerSection placement="bottom" />
    </main>
  );
}
