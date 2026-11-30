import { notFound } from "next/navigation";

import { getProductBySlug } from "../../api/products.api";
import { ProductApiError } from "../../types/product.types";
import type { StorefrontProductDetail } from "../../types/product-detail.types";

import ProductDetailView from "./ProductDetailView";

/**
 * Props accepted by the product detail page content.
 */
type ProductDetailPageContentProps = {
  /** Dynamic product slug. */
  slug: string;
};

/**
 * Fetches the product and handles API errors.
 *
 * A missing product is converted to Next.js notFound().
 * Other API errors are rethrown so they are not silently hidden.
 *
 * @param props Product slug.
 * @returns Complete product detail view.
 */
export default async function ProductDetailPageContent({
  slug,
}: ProductDetailPageContentProps) {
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
