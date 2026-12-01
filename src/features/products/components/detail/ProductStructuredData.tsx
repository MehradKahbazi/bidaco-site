import type { StorefrontProductDetail } from "../../types/product-detail.types";

/**
 * Props accepted by the product structured-data component.
 */
type ProductStructuredDataProps = {
  product: StorefrontProductDetail;
  override: Record<string, unknown> | null;
};

/**
 * Renders JSON-LD structured data for a product page.
 *
 * A custom administrative override takes precedence over the generated
 * default Product schema.
 *
 * @param props - Product information and optional custom JSON-LD.
 * @returns JSON-LD script element.
 */
export default function ProductStructuredData({
  product,
  override,
}: ProductStructuredDataProps) {
  const structuredData = override ?? {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription ?? product.description ?? undefined,
    sku: product.sku ?? undefined,
    image: product.images.map((image) => image.path).filter(Boolean),
    brand: product.brand
      ? {
          "@type": "Brand",
          name: product.brand.name,
        }
      : undefined,
    aggregateRating:
      product.reviewCount > 0
        ? {
            "@type": "AggregateRating",
            ratingValue: product.averageRating,
            reviewCount: product.reviewCount,
          }
        : undefined,
  };

  const serializedData = JSON.stringify(structuredData).replace(
    /</g,
    "\\u003c",
  );

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializedData,
      }}
    />
  );
}
