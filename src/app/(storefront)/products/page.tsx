import { Suspense } from "react";

import ProductCatalogPage from "@/features/products/components/catalog/ProductCatalogPage";
import { getProductCatalogPageData } from "@/features/products/services/product-catalog-page.service";

import type { Metadata } from "next";

interface ProductsPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export const metadata: Metadata = {
  title: "همه محصولات",
  description: "مشاهده و خرید انواع محصولات فروشگاه بیداکو",
};

/**
 * Renders the products catalog after resolving runtime route parameters
 * and retrieving the corresponding product data.
 *
 * @param props - Products route search parameters.
 * @returns The rendered products catalog.
 */
async function ProductsPageContent({ searchParams }: ProductsPageProps) {
  const resolvedSearchParams = await searchParams;
  const data = await getProductCatalogPageData(resolvedSearchParams);

  return <ProductCatalogPage data={data} />;
}

/**
 * Renders the products route with a Suspense boundary around runtime data
 * access so Next.js can prerender the surrounding page shell.
 *
 * @param props - Products route search parameters.
 * @returns The products route.
 */
export default function ProductsPage({ searchParams }: ProductsPageProps) {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto min-h-[50vh] px-4 py-8">
          <div className="h-8 w-48 animate-pulse rounded-lg bg-gray-200" />
          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div
                key={index}
                className="h-64 animate-pulse rounded-xl bg-gray-100"
              />
            ))}
          </div>
        </div>
      }
    >
      <ProductsPageContent searchParams={searchParams} />
    </Suspense>
  );
}
