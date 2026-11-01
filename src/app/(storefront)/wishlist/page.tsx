"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";

import WishlistCard from "@/features/account/components/WishlistCard";
import { mockWishlist } from "@/features/account/data/wishlist.mock";
import type { WishlistProduct } from "@/features/account/types/wishlist.types";
import EmptyState from "@/features/shared/components/EmptyState";

export default function WishlistPage() {
  const [products, setProducts] = useState(mockWishlist);
  const [notice, setNotice] = useState("");

  function handleRemove(id: string) {
    setProducts((current) => current.filter((product) => product.id !== id));

    setNotice("محصول از علاقه‌مندی‌ها حذف شد.");
  }

  function handleAddToCart(product: WishlistProduct) {
    // TODO: اتصال به سیستم واقعی سبد خرید
    setNotice(`برای افزودن «${product.title}» باید سبد خرید به API متصل شود.`);
  }

  return (
    <main className="min-h-[70vh] bg-[#fffefb]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-7 flex items-center gap-3">
          <Link
            href="/"
            aria-label="بازگشت به صفحه اصلی"
            className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-[#eae9e3] text-gray-600 transition hover:bg-gray-50"
          >
            <ArrowRight size={20} />
          </Link>

          <div>
            <p className="text-sm text-gray-500">خانه / علاقه‌مندی‌ها</p>

            <h1 className="mt-1 text-2xl font-bold text-[#123f35] sm:text-3xl">
              علاقه‌مندی‌های من
            </h1>
          </div>
        </div>

        {notice && (
          <div
            role="status"
            className="mb-5 flex items-center justify-between gap-3 rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-700"
          >
            <span>{notice}</span>

            <button
              type="button"
              onClick={() => setNotice("")}
              className="shrink-0 font-semibold text-[#123f35]"
            >
              بستن
            </button>
          </div>
        )}

        <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-6">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-bold text-gray-900">محصولات ذخیره‌شده</h2>

              <p className="mt-1 text-sm text-gray-500">
                {products.length.toLocaleString("fa-IR")} محصول
              </p>
            </div>

            <Heart size={22} className="text-[#123f35]" />
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((product) => (
                <WishlistCard
                  key={product.id}
                  product={product}
                  onRemove={handleRemove}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Heart}
              title="هنوز محصولی ذخیره نکردی"
              description="محصولات موردعلاقه‌ات رو به این فهرست اضافه کن تا هر زمان خواستی راحت‌تر بهشون دسترسی داشته باشی."
              actionLabel="مشاهده محصولات"
              actionHref="/products"
            />
          )}
        </section>
      </div>
    </main>
  );
}
