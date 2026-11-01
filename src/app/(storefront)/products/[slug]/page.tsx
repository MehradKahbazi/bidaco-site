import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import ProductGallery from "@/features/products/components/ProductGallery";
import ProductInfo from "@/features/products/components/ProductInfo";
import ProductPurchase from "@/features/products/components/ProductPurchase";
import ProductSpecifications from "@/features/products/components/ProductSpecifications";
import RelatedProducts from "@/features/products/components/RelatedProducts";

import { productDetails } from "@/features/products/data/product-detail";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = productDetails[slug];

  if (!product) {
    return {
      title: "محصول پیدا نشد | کاغذفا",
    };
  }

  return {
    title: `${product.title} | کاغذفا`,
    description: product.subtitle,
  };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<ProductPageFallback />}>
      <ProductPageContent params={params} />
    </Suspense>
  );
}

async function ProductPageContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = productDetails[slug];

  if (!product) {
    notFound();
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#fffefb] pb-36 text-[#303b32] md:pb-12"
    >
      <div className="mx-auto max-w-[1170px] px-4 py-5 sm:px-6 sm:py-8 lg:py-10">
        {/* اطلاعات و تصاویر محصول */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-12">
          <ProductGallery title={product.title} images={product.images} />

          <div className="min-w-0">
            <ProductInfo
              title={product.title}
              subtitle={product.subtitle}
              sku={product.sku}
              category={product.category}
              categoryHref={product.categoryHref}
              available={product.available}
            />

            <div className="mt-6">
              <ProductPurchase
                price={product.price}
                oldPrice={product.oldPrice}
                variants={product.variants}
                available={product.available}
              />
            </div>
          </div>
        </div>

        {/* مشخصات و توضیحات */}
        <div className="mt-10 border-t border-[#eae9e3] pt-8 sm:mt-14 sm:pt-10">
          <div className="max-w-3xl">
            <ProductSpecifications
              description={product.description}
              specifications={product.specifications}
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
