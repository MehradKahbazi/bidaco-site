import { notFound } from "next/navigation";

import { getProductBySlug } from "../../api/products.api";
import { ProductApiError } from "../../types/product.types";
import type { StorefrontProductDetail } from "../../types/product-detail.types";

import ProductDetailView from "./ProductDetailView";

/**
 * Props accepted by the product detail page content.
 */
type ProductDetailPageContentProps = {
  /** Dynamic route parameters. */
  params: Promise<{ slug: string }>;
};

/**
 * Fetches the product and handles API errors.
 *
 * @param props Dynamic route parameters.
 * @returns Complete product detail view.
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

  return <ProductDetailView product={product} />;
}
