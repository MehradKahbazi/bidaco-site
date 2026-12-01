import { notFound } from "next/navigation";

import { getProductBySlug } from "../../api/products.api";
import { getProductSeo } from "../../api/product-seo.api";

import { ProductApiError } from "../../types/product.types";
import type { StorefrontProductDetail } from "../../types/product-detail.types";

import ProductStructuredData from "./ProductStructuredData";
import ProductDetailView from "./ProductDetailView";

/**
 * Props accepted by the product detail page content.
 */
type ProductDetailPageContentProps = {
  params: Promise<{ slug: string }>;
};

/**
 * Fetches product data and its public SEO metadata.
 *
 * SEO metadata is optional for rendering. When its endpoint is unavailable,
 * the product page still renders using its default structured data.
 *
 * @param props - Dynamic route parameters.
 * @returns Complete product detail view with JSON-LD.
 */
export default async function ProductDetailPageContent({
  params,
}: ProductDetailPageContentProps) {
  const { slug } = await params;

  let product: StorefrontProductDetail;

  try {
    product = await getProductBySlug<StorefrontProductDetail>(slug);
  } catch (error) {
    if (error instanceof ProductApiError && error.status === 404) {
      notFound();
    }

    throw error;
  }

  let structuredDataOverride: Record<string, unknown> | null = null;

  try {
    const seo = await getProductSeo(Number(product.id));
    structuredDataOverride = seo.structuredDataOverride;
  } catch {
    structuredDataOverride = null;
  }

  return (
    <>
      <ProductStructuredData
        product={product}
        override={structuredDataOverride}
      />

      <ProductDetailView product={product} />
    </>
  );
}
