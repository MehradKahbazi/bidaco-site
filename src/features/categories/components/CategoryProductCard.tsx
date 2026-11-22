import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShoppingCart } from "lucide-react";

import type { CategoryPageProduct } from "./CategoryPageContent";

/** Local fallback image for products without an assigned primary image. */
const FALLBACK_PRODUCT_IMAGE = "/images/product-copy.jpg";

/**
 * Formats an API price value using Persian digits and separators.
 *
 * @param price - Numeric or decimal-string price.
 * @returns Formatted price.
 */
function formatPrice(price: number | string | null): string {
  if (price === null || price === "") {
    return "نامشخص";
  }

  const numericPrice = Number(price);

  if (!Number.isFinite(numericPrice)) {
    return "نامشخص";
  }

  return new Intl.NumberFormat("fa-IR").format(numericPrice);
}

/**
 * Renders one backend product inside a category listing.
 *
 * @param props - Product card properties.
 * @param props.product - Product returned by the category products API.
 * @returns Category product card.
 */
export default function CategoryProductCard({
  product,
}: {
  product: CategoryPageProduct;
}) {
  const imageSource = product.imageUrl || FALLBACK_PRODUCT_IMAGE;

  const comparePrice =
    product.comparePrice !== null &&
    Number(product.comparePrice) > Number(product.price);

  return (
    <article className="group min-w-0 overflow-hidden rounded-2xl border border-[#eae9e3] bg-white transition hover:-translate-y-0.5 hover:border-[#c7d3c6] hover:shadow-sm">
      <Link
        href={`/products/${product.slug}`}
        className="block"
        aria-label={`مشاهده ${product.name}`}
      >
        <div className="relative aspect-square overflow-hidden bg-[#f8f8f4]">
          <Image
            src={imageSource}
            alt={product.image?.alt || product.name}
            fill
            unoptimized
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 260px"
            className="object-contain p-3 transition duration-300 group-hover:scale-105 sm:p-5"
          />
        </div>
      </Link>

      <div className="p-3 sm:p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span
            className={`flex items-center gap-1 text-[11px] ${
              product.inStock ? "text-[#278052]" : "text-[#a34b26]"
            }`}
          >
            {product.inStock && <CheckCircle2 size={13} />}
            {product.inStock ? "موجود" : "ناموجود"}
          </span>

          {product.brand && (
            <span className="max-w-[55%] truncate text-[11px] text-[#777970]">
              {product.brand.name}
            </span>
          )}
        </div>

        <Link href={`/products/${product.slug}`}>
          <h2 className="line-clamp-2 min-h-12 text-sm font-semibold leading-6 text-[#303b32] transition group-hover:text-[#123f35]">
            {product.name}
          </h2>
        </Link>

        <div className="mt-3 min-h-12">
          {comparePrice && (
            <p className="text-xs text-[#9a9b94] line-through">
              {formatPrice(product.comparePrice)} تومان
            </p>
          )}

          <p className="mt-1 text-sm font-bold text-[#123f35]">
            {formatPrice(product.price)}
            {product.price !== null && (
              <span className="mr-1 text-[10px] font-normal text-[#777970]">
                تومان
              </span>
            )}
          </p>
        </div>

        <Link
          href={`/products/${product.slug}`}
          aria-label={`مشاهده و خرید ${product.name}`}
          aria-disabled={!product.inStock}
          tabIndex={product.inStock ? 0 : -1}
          className={`mt-3 flex min-h-10 items-center justify-center gap-2 rounded-xl px-3 text-xs font-semibold transition ${
            product.inStock
              ? "bg-[#edf4e9] text-[#123f35] hover:bg-[#dfeada]"
              : "pointer-events-none bg-[#f1f1ed] text-[#92948d]"
          }`}
        >
          <ShoppingCart size={15} />
          {product.inStock ? "مشاهده و خرید" : "ناموجود"}
        </Link>
      </div>
    </article>
  );
}
