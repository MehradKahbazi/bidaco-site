import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ProductDetailData } from "@/features/products/data/product-detail";

type RelatedProductsProps = {
  products: ProductDetailData["relatedProducts"];
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price);

export default function RelatedProducts({ products }: RelatedProductsProps) {
  if (products.length === 0) return null;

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
        {products.map((product) => (
          <Link
            key={product.id}
            href={product.href}
            className="group min-w-0 overflow-hidden rounded-2xl border border-[#eae9e3] bg-white transition hover:-translate-y-0.5 hover:border-[#c5d2c5] hover:shadow-sm"
          >
            <div className="relative aspect-square overflow-hidden bg-[#f8f8f4]">
              <Image
                src={product.image}
                alt={product.title}
                fill
                sizes="(max-width: 640px) 45vw, 30vw"
                className="object-contain p-2 transition duration-300 group-hover:scale-105 sm:p-4"
              />
            </div>

            <div className="p-3 sm:p-4">
              <h3 className="line-clamp-2 min-h-10 text-sm font-semibold leading-6 text-[#303b32]">
                {product.title}
              </h3>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-[#123f35]">
                  {formatPrice(product.price)}
                  <span className="mr-1 text-[10px] font-normal text-[#777970]">
                    تومان
                  </span>
                </p>

                <ArrowLeft
                  size={16}
                  className="text-[#123f35] transition group-hover:-translate-x-1"
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
