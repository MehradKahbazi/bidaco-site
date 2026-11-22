import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";

import type { Product } from "../data/products";
import type { StorefrontProduct } from "../types/product.types";

/**
 * Supported product models for the shared product card.
 *
 * Product is the legacy mock-data model used by pages that have not
 * yet been connected to the public products API.
 *
 * StorefrontProduct is the new API model returned by the NestJS backend.
 */
type ProductCardData = Product | StorefrontProduct;

type ProductCardProps = {
  /** Product data from either the legacy mock source or public API. */
  product: ProductCardData;
};

/** Local fallback image displayed when a product image is unavailable. */
const FALLBACK_PRODUCT_IMAGE = "/images/product-copy.jpg";

/**
 * Determines whether a product uses the legacy mock-data structure.
 *
 * @param product - Product object to inspect.
 * @returns True when the product uses the legacy Product interface.
 */
function isLegacyProduct(product: ProductCardData): product is Product {
  return "title" in product;
}

/**
 * Formats a numeric or string price using Persian digits.
 *
 * @param price - Price received from the backend or mock data.
 * @returns Formatted price string.
 */
function formatPrice(price: number | string | null): string {
  if (price === null || price === "") {
    return "قیمت نامشخص";
  }

  const numericPrice = Number(
    String(price)
      .replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
      .replace(/,/g, ""),
  );

  if (!Number.isFinite(numericPrice)) {
    return "قیمت نامشخص";
  }

  return new Intl.NumberFormat("fa-IR").format(numericPrice);
}

/**
 * Renders a product card compatible with both legacy and API product models.
 *
 * The component normalizes the differences between the two data structures
 * internally, allowing existing pages to continue using mock data while
 * newly connected pages receive live backend products.
 *
 * @param props - Component properties.
 * @param props.product - Product information.
 * @returns A responsive product card.
 */
export default function ProductCard({ product }: ProductCardProps) {
  const legacy = isLegacyProduct(product);

  const name = legacy ? product.title : product.name;

  const description = legacy
    ? product.subtitle
    : product.shortDescription ||
      product.brand?.name ||
      product.category?.name ||
      "";

  const imageSource = legacy
    ? product.image || FALLBACK_PRODUCT_IMAGE
    : product.image?.path || FALLBACK_PRODUCT_IMAGE;

  const imageAlt = legacy ? product.title : product.image?.alt || product.name;

  const price = legacy ? product.price : product.price;

  const rating = legacy
    ? Number(product.rating.replace(",", "."))
    : product.averageRating;

  return (
    <article className="min-w-0 overflow-hidden rounded-xl border border-[#f0efeb] bg-white shadow-[0_3px_15px_rgba(35,55,45,0.04)]">
      <div className="relative h-32 overflow-hidden rounded-t-xl bg-white sm:h-36 lg:h-32">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`مشاهده محصول ${name}`}
          className="absolute inset-0"
        >
          <Image
            src={imageSource}
            alt={imageAlt}
            fill
            unoptimized
            sizes="(max-width: 640px) 45vw, 25vw"
            className="rounded-t-xl object-cover"
          />
        </Link>

        <button
          type="button"
          aria-label={`افزودن ${name} به علاقه‌مندی‌ها`}
          className="absolute left-2.5 top-2.5 z-10 grid size-7 place-items-center rounded-full border border-[#e6e9e6] bg-white/90"
        >
          <Heart size={15} strokeWidth={1.8} />
        </button>
      </div>

      <Link
        href={`/products/${product.slug}`}
        className="block p-3 transition-colors hover:bg-[#fafbf9]"
      >
        <h3 className="truncate text-[15px] font-bold text-[#173f36] sm:text-base">
          {name}
        </h3>

        <p className="mt-1 truncate text-[14px] text-[#939995]">
          {description}
        </p>

        <div className="mt-3 flex items-center justify-between gap-1">
          <strong className="whitespace-nowrap text-[14px] font-extrabold text-[#1b5b45] sm:text-base">
            {formatPrice(price)}
            {price !== null && price !== "" ? " تومان" : ""}
          </strong>

          {Number.isFinite(rating) && rating > 0 && (
            <span className="whitespace-nowrap text-[14px] text-[#245c49]">
              ★{" "}
              {new Intl.NumberFormat("fa-IR", {
                maximumFractionDigits: 1,
              }).format(rating)}
            </span>
          )}
        </div>
      </Link>
    </article>
  );
}
