import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import ProductGallery from "@/features/products/components/ProductGallery";
import ProductInfo from "@/features/products/components/ProductInfo";
import ProductPurchase from "@/features/products/components/ProductPurchase";
import ProductSpecifications from "@/features/products/components/ProductSpecifications";
import RelatedProducts from "@/features/products/components/RelatedProducts";

import { getProductBySlug } from "@/features/products/api/products.api";
import type { StorefrontProductDetail } from "@/features/products/types/product-detail.types";
import { getProductImageUrl } from "@/features/products/utils/product-image";

/**
 * Props accepted by the dynamic product detail route.
 */
type ProductPageProps = {
  /** Dynamic route parameters provided by Next.js. */
  params: Promise<{ slug: string }>;
};

/**
 * Generates SEO metadata using the latest product information from the API.
 *
 * @param params Dynamic route parameters.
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
 * Renders the product page inside a loading boundary.
 *
 * @param props Dynamic route parameters.
 * @returns Product page with a Suspense fallback.
 */
export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<ProductPageFallback />}>
      <ProductPageContent params={params} />
    </Suspense>
  );
}

/**
 * Fetches and renders the complete product information.
 *
 * @param props Dynamic route parameters.
 * @returns Fully populated product detail page.
 */
async function ProductPageContent({ params }: ProductPageProps) {
  const { slug } = await params;

  const product = await getProductBySlug<StorefrontProductDetail>(slug);

  if (!product) {
    notFound();
  }

  /**
   * Builds the product gallery image list.
   * Uses a local fallback when the API has no product images.
   */
  const productImages = (
    product.images.length > 0
      ? product.images
      : product.image
        ? [product.image]
        : []
  ).map((image) => getProductImageUrl(image.path));

  if (productImages.length === 0) {
    productImages.push("/images/product-copy.jpg");
  }

  /**
   * Convert API specification fields into the label/value shape
   * currently consumed by ProductSpecifications.
   */
  const specifications = product.specifications.map((specification) => ({
    label: specification.name,
    value: [specification.value, specification.unit]
      .filter((value) => value !== null && value !== undefined && value !== "")
      .join(" "),
  }));

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#fffefb] pb-36 text-[#303b32] md:pb-12"
    >
      <div className="mx-auto max-w-[1170px] px-4 py-5 sm:px-6 sm:py-8 lg:py-10">
        {/* اطلاعات و تصاویر محصول */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-12">
          <ProductGallery title={product.name} images={productImages} />

          <div className="min-w-0">
            <ProductInfo
              title={product.name}
              subtitle={product.shortDescription ?? ""}
              sku={product.sku ?? "—"}
              category={product.category?.name ?? "بدون دسته‌بندی"}
              categoryHref={
                product.category ? `/category/${product.category.slug}` : "/"
              }
              available={product.inStock}
            />

            <div className="mt-6">
              <ProductPurchase
                price={Number(product.price ?? 0)}
                oldPrice={
                  product.comparePrice
                    ? Number(product.comparePrice)
                    : undefined
                }
                variants={product.variants}
                available={product.inStock}
              />
            </div>
          </div>
        </div>

        {/* مشخصات و توضیحات */}
        <div className="mt-10 border-t border-[#eae9e3] pt-8 sm:mt-14 sm:pt-10">
          <div className="max-w-3xl">
            <ProductSpecifications
              description={
                product.description ?? product.shortDescription ?? ""
              }
              specifications={specifications}
            />
          </div>
        </div>

        {/* محصولات مرتبط */}
        <div className="mt-10 border-t border-[#eae9e3] pt-8 sm:mt-14 sm:pt-10">
          <RelatedProducts products={product.relatedProducts} />
        </div>
      </div>
    </main>
  );
}

/**
 * Displays the loading skeleton while product data is being fetched.
 *
 * @returns Product detail loading placeholder.
 */
function ProductPageFallback() {
  return (
    <main
      dir="rtl"
      className="min-h-screen animate-pulse bg-[#fffefb] pb-36 md:pb-12"
    >
      <div className="mx-auto max-w-[1170px] px-4 py-5 sm:px-6 sm:py-8 lg:py-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-12">
          <div className="aspect-square rounded-2xl bg-[#edf4e9]" />

          <div className="space-y-5">
            <div className="h-8 w-3/4 rounded-lg bg-[#edf4e9]" />
            <div className="h-5 w-1/2 rounded-lg bg-[#edf4e9]" />
            <div className="h-24 rounded-xl bg-[#edf4e9]" />
            <div className="h-12 rounded-xl bg-[#edf4e9]" />
          </div>
        </div>

        <div className="mt-12 h-40 rounded-2xl bg-[#edf4e9]" />
      </div>
    </main>
  );
}
