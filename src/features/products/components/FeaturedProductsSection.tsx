import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "@/features/shared/components/SectionHeading";
import ProductGrid from "./ProductGrid";

export default function FeaturedProductsSection() {
  return (
    <section id="products" className="pb-9 pt-9 sm:pb-12 sm:pt-11">
      <SectionHeading
        title="محصولات منتخب"
        description="پرفروش‌ترین‌ها را از دست ندهید"
        leaf
      />

      <div className="relative">
        <ProductGrid />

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
    </section>
  );
}
