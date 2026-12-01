import type { Metadata } from "next";
import { Suspense } from "react";

import { getProductBySlug } from "@/features/products/api/products.api";
import { getProductSeo } from "@/features/products/api/product-seo.api";

import type { StorefrontProductDetail } from "@/features/products/types/product-detail.types";

import ProductDetailPageContent from "@/features/products/components/detail/ProductDetailPageContent";
import ProductPageSkeleton from "@/features/products/components/detail/ProductPageSkeleton";

/**
 * Product details depend on uncached runtime API data.
 */
export const instant = false;

/**
 * Props accepted by the dynamic product detail route.
 */
type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

/**
 * Generates product metadata using the product and its SEO configuration.
 *
 * @param props - Dynamic route parameters.
 * @returns Metadata for the requested product page.
 */
export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const product = await getProductBySlug<StorefrontProductDetail>(slug);

    let seo = null;

    try {
      seo = await getProductSeo(Number(product.id));
    } catch {
      seo = null;
    }

    const title = seo?.metaTitle ?? `${product.name} | بیداکو`;

    const description =
      seo?.metaDescription ??
      product.shortDescription ??
      product.description ??
      undefined;

    const openGraphTitle = seo?.ogTitle ?? title;

    const openGraphDescription = seo?.ogDescription ?? description;

    const openGraphImage = seo?.ogImage ?? product.image?.path ?? undefined;

    const twitterTitle = seo?.twitterTitle ?? openGraphTitle;

    const twitterDescription = seo?.twitterDescription ?? openGraphDescription;

    const twitterImage = seo?.twitterImage ?? openGraphImage;

    return {
      title: {
        absolute: title,
      },
      description,
      alternates: seo?.canonicalUrl
        ? {
            canonical: seo.canonicalUrl,
          }
        : undefined,
      robots: {
        index: seo?.index ?? true,
        follow: seo?.follow ?? true,
      },
      openGraph: {
        type: "website",
        title: openGraphTitle,
        description: openGraphDescription,
        images: openGraphImage ? [openGraphImage] : undefined,
      },
      twitter: {
        card: twitterImage ? "summary_large_image" : "summary",
        title: twitterTitle,
        description: twitterDescription,
        images: twitterImage ? [twitterImage] : undefined,
      },
    };
  } catch {
    return {
      title: {
        absolute: "محصول پیدا نشد | بیداکو",
      },
    };
  }
}

/**
 * Renders the product detail route with a loading boundary.
 *
 * @param props - Dynamic route parameters.
 * @returns Product detail page.
 */
export default async function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<ProductPageSkeleton />}>
      <ProductDetailPageContent params={params} />
    </Suspense>
  );
}
