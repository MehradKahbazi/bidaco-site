import HeroSection from "@/features/home/components/HeroSection";
import BenefitsSection from "@/features/home/components/BenefitsSection";
import BulkPurchaseBanner from "@/features/home/components/BulkPurchaseBanner";

import { CategorySection } from "@/features/categories";
import { FeaturedProductsSection } from "@/features/products";


export default function HomePage() {
  return (
    <main id="home" className="overflow-hidden">

      <HeroSection />

      <div className="mx-auto max-w-[1170px] px-4 sm:px-6">
        <CategorySection />
        <FeaturedProductsSection />
      </div>

      <BenefitsSection />

      <BulkPurchaseBanner />


    </main>
  );
}
