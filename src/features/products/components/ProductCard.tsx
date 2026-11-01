import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import type { Product } from "../data/products";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="min-w-0 overflow-hidden rounded-xl border border-[#f0efeb] bg-white shadow-[0_3px_15px_rgba(35,55,45,0.04)]">
      <div className="relative h-32 overflow-hidden rounded-t-xl bg-white sm:h-36 lg:h-32">
        <Link
          href={`/products/${product.slug}`}
          aria-label={`مشاهده محصول ${product.title}`}
          className="absolute inset-0"
        >
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 45vw, 25vw"
            className="rounded-t-xl object-cover"
          />
        </Link>

        <button
          type="button"
          aria-label={`افزودن ${product.title} به علاقه‌مندی‌ها`}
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
          {product.title}
        </h3>

        <p className="mt-1 text-[14px] text-[#939995]">
          {product.subtitle}
        </p>

        <div className="mt-3 flex items-center justify-between gap-1">
          <strong className="whitespace-nowrap text-[14px] font-extrabold text-[#1b5b45] sm:text-base">
            {product.price} تومان
          </strong>

          <span className="whitespace-nowrap text-[14px] text-[#245c49]">
            ★ {product.rating}
          </span>
        </div>
      </Link>
    </article>
  );
}