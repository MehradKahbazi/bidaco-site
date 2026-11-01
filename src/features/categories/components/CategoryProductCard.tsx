import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShoppingCart } from "lucide-react";
import type { CategoryProduct } from "@/features/categories/data/category-data";

type CategoryProductCardProps = {
  product: CategoryProduct;
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price);

export default function CategoryProductCard({
  product,
}: CategoryProductCardProps) {
  return (
    <article className="group min-w-0 overflow-hidden rounded-2xl border border-[#eae9e3] bg-white transition hover:-translate-y-0.5 hover:border-[#c7d3c6] hover:shadow-sm">
      <Link
        href={`/products/${product.slug}`}
        className="block"
        aria-label={`مشاهده ${product.title}`}
      >
        <div className="relative aspect-square overflow-hidden bg-[#f8f8f4]">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 260px"
            className="object-contain p-3 transition duration-300 group-hover:scale-105 sm:p-5"
          />
        </div>
      </Link>

      <div className="p-3 sm:p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span
            className={`flex items-center gap-1 text-[11px] ${
              product.available ? "text-[#278052]" : "text-[#a34b26]"
            }`}
          >
            {product.available && <CheckCircle2 size={13} />}
            {product.available ? "موجود" : "ناموجود"}
          </span>

          <span className="text-[11px] text-[#777970]">
            {product.size} · {product.grammage} گرم
          </span>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h2 className="line-clamp-2 min-h-12 text-sm font-semibold leading-6 text-[#303b32] transition group-hover:text-[#123f35]">
            {product.title}
          </h2>
        </Link>

        <div className="mt-3 min-h-12">
          {product.oldPrice && (
            <p className="text-xs text-[#9a9b94] line-through">
              {formatPrice(product.oldPrice)} تومان
            </p>
          )}

          <p className="mt-1 text-sm font-bold text-[#123f35]">
            {formatPrice(product.price)}
            <span className="mr-1 text-[10px] font-normal text-[#777970]">
              تومان
            </span>
          </p>
        </div>

        <Link
          href={`/products/${product.slug}`}
          aria-label={`انتخاب ${product.title}`}
          className={`mt-3 flex min-h-10 items-center justify-center gap-2 rounded-xl px-3 text-xs font-semibold transition ${
            product.available
              ? "bg-[#edf4e9] text-[#123f35] hover:bg-[#dfeada]"
              : "pointer-events-none bg-[#f1f1ed] text-[#92948d]"
          }`}
          aria-disabled={!product.available}
          tabIndex={product.available ? 0 : -1}
        >
          <ShoppingCart size={15} />
          {product.available ? "مشاهده و خرید" : "ناموجود"}
        </Link>
      </div>
    </article>
  );
}
