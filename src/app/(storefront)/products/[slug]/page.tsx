import type { Metadata } from "next";
import { Suspense } from "react";

import { getProductBySlug } from "@/features/products/api/products.api";
import type { StorefrontProductDetail } from "@/features/products/types/product-detail.types";

import ProductDetailPageContent from "@/features/products/components/detail/ProductDetailPageContent";
import ProductPageSkeleton from "@/features/products/components/detail/ProductPageSkeleton";

/**
 * Product details depend on uncached runtime API data.
 * Render this route on demand instead of attempting instant prerendering.
 */
export const instant = false;

/**
 * Props accepted by the dynamic product detail route.
 */
type ProductPageProps = {
  /** Dynamic route parameters provided by Next.js. */
  params: Promise<{ slug: string }>;
};

/**
 * Generates SEO metadata using the latest product information.
 *
 * @param props Dynamic route parameters.
 * @returns Metadata for the requested product page.
 */
export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const product = await getProductBySlug<StorefrontProductDetail>(slug);

    return {
      title: `${product.name} | بیداکو`,
      description: product.shortDescription ?? product.description ?? undefined,
    };
  } catch {
    return {
      title: "محصول پیدا نشد | بیداکو",
    };
  }
}

/**
 * Renders the product detail route with a loading boundary.
 *
 * @param props Dynamic route parameters.
 * @returns Product detail page.
 */
export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;

  return (
    <Suspense fallback={<ProductPageSkeleton />}>
      <ProductDetailPageContent params={params} />
    </Suspense>
  );
}
