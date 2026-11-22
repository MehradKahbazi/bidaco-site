import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import type { StorefrontRelatedProduct } from "@/features/products/types/product-detail.types";
import { getProductImageUrl } from "@/features/products/utils/product-image";

/**
 * Props accepted by the related-products section.
 */
type RelatedProductsProps = {
  /** Related products returned by the product detail API. */
  products: StorefrontRelatedProduct[];
};

/**
 * Formats a product price using Persian locale digits.
 *
 * @param price Price returned by the API, or null when unavailable.
 * @returns Formatted price or a fallback label.
 */
function formatPrice(price: string | null): string {
  if (price === null) {
    return "تماس بگیرید";
  }

  const numericPrice = Number(price);

  if (!Number.isFinite(numericPrice)) {
    return "تماس بگیرید";
  }

  return new Intl.NumberFormat("fa-IR").format(numericPrice);
}

/**
 * Renders products explicitly related to the current product.
 *
 * @param props Related products from the API.
 * @returns Related-products section, or null when no products exist.
 */
export default function RelatedProducts({ products }: RelatedProductsProps) {
  if (products.length === 0) {
    return null;
  }

  return (
    <section>
      <div className="mb-5 flex items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#183c32] sm:text-xl">
            شاید این‌ها هم به کارت بیاد
          </h2>

          <p className="mt-1 text-xs text-[#777970]">
            محصولات مرتبط با انتخاب شما
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3">
        {products.map((product) => {
          const imageUrl = product.image?.path
            ? getProductImageUrl(product.image.path)
            : "/images/product-copy.jpg";

          return (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group min-w-0 overflow-hidden rounded-2xl border border-[#eae9e3] bg-white transition hover:-translate-y-0.5 hover:border-[#c5d2c5] hover:shadow-sm"
            >
              <div className="relative aspect-square overflow-hidden bg-[#f8f8f4]">
                <Image
                  src={imageUrl}
                  alt={product.image?.alt || product.name}
                  fill
                  unoptimized
                  sizes="(max-width: 640px) 45vw, 30vw"
                  className="object-contain p-2 transition duration-300 group-hover:scale-105 sm:p-4"
                />
              </div>

              <div className="p-3 sm:p-4">
                <h3 className="line-clamp-2 min-h-10 text-sm font-semibold leading-6 text-[#303b32]">
                  {product.name}
                </h3>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-bold text-[#123f35]">
                    {formatPrice(product.price)}

                    {product.price !== null && (
                      <span className="mr-1 text-[10px] font-normal text-[#777970]">
                        تومان
                      </span>
                    )}
                  </p>

                  <ArrowLeft
                    size={16}
                    className="text-[#123f35] transition group-hover:-translate-x-1"
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
