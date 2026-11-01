import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import type { WishlistProduct } from "../types/wishlist.types";

type WishlistCardProps = {
  product: WishlistProduct;
  onRemove: (id: string) => void;
  onAddToCart: (product: WishlistProduct) => void;
};

export default function WishlistCard({
  product,
  onRemove,
  onAddToCart,
}: WishlistCardProps) {
  const discount =
    product.previousPrice && product.previousPrice > product.price
      ? Math.round(
          ((product.previousPrice - product.price) / product.previousPrice) *
            100,
        )
      : 0;

  return (
    <article className="relative flex min-w-0 flex-col rounded-2xl border border-[#eae9e3] bg-white p-3 transition-shadow hover:shadow-md sm:p-4">
      <button
        type="button"
        onClick={() => onRemove(product.id)}
        aria-label={`حذف ${product.title} از علاقه‌مندی‌ها`}
        className="absolute left-5 top-5 z-10 flex size-9 items-center justify-center rounded-full bg-white text-gray-500 shadow-sm transition hover:text-red-600"
      >
        <Heart size={18} fill="currentColor" />
      </button>

      <Link
        href={`/products/${product.slug}`}
        className="relative mb-4 flex aspect-square items-center justify-center overflow-hidden rounded-xl bg-[#f8f8f4] p-3"
      >
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 220px"
          className="object-contain p-3"
        />

        {discount > 0 && (
          <span className="absolute right-2 top-2 rounded-lg bg-red-50 px-2 py-1 text-xs font-bold text-red-600">
            {discount}٪ تخفیف
          </span>
        )}
      </Link>

      <Link
        href={`/products/${product.slug}`}
        className="line-clamp-2 min-h-12 text-sm leading-6 font-semibold text-gray-800 transition hover:text-[#123f35]"
      >
        {product.title}
      </Link>

      <div className="mt-3 flex min-h-12 flex-col justify-end gap-1">
        {product.previousPrice && product.previousPrice > product.price && (
          <span className="text-xs text-gray-400 line-through">
            {product.previousPrice.toLocaleString("fa-IR")} تومان
          </span>
        )}

        <span className="text-base font-bold text-[#123f35]">
          {product.price.toLocaleString("fa-IR")} تومان
        </span>
      </div>

      {!product.inStock && <p className="mt-2 text-xs text-red-600">ناموجود</p>}

      <button
        type="button"
        disabled={!product.inStock}
        onClick={() => onAddToCart(product)}
        className="mt-4 flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#123f35] px-3 py-2 text-sm font-semibold text-white transition hover:bg-[#1b5547] disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
      >
        <ShoppingCart size={17} />
        افزودن به سبد خرید
      </button>
    </article>
  );
}
