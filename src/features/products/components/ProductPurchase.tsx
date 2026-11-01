"use client";

import { useMemo, useState } from "react";
import { Check, Minus, Plus, ShoppingCart } from "lucide-react";
import type { ProductVariant } from "@/features/products/data/product-detail";

type ProductPurchaseProps = {
  price: number;
  oldPrice?: number;
  variants: ProductVariant[];
  available: boolean;
};

const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price);

export default function ProductPurchase({
  price,
  oldPrice,
  variants,
  available,
}: ProductPurchaseProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(
    variants[0]?.id ?? "",
  );
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState("");

  const selectedVariant = useMemo(
    () => variants.find((variant) => variant.id === selectedVariantId),
    [selectedVariantId, variants],
  );

  const unitPrice = selectedVariant?.price ?? price;
  const totalPrice = unitPrice * quantity;
  const canPurchase = available && (selectedVariant?.available ?? false);

  const handleVariantChange = (variantId: string) => {
    setSelectedVariantId(variantId);
    setFeedback("");
  };

  const handleQuantityChange = (nextQuantity: number) => {
    setQuantity(Math.max(1, Math.min(99, nextQuantity)));
    setFeedback("");
  };

  const handleAddToCart = () => {
    if (!canPurchase) return;

    setFeedback(
      `${selectedVariant?.label ?? "محصول"}، تعداد ${formatPrice(quantity)} عدد، به‌صورت آزمایشی انتخاب شد.`,
    );
  };

  return (
    <>
      <section className="rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-xs text-[#777970]">قیمت بسته انتخابی</p>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="text-2xl font-bold text-[#123f35]">
                {formatPrice(unitPrice)}
              </span>
              <span className="text-sm text-[#777970]">تومان</span>
            </div>

            {oldPrice && !selectedVariant && (
              <p className="mt-1 text-sm text-[#9a9b94] line-through">
                {formatPrice(oldPrice)} تومان
              </p>
            )}
          </div>

          {oldPrice && (
            <span className="rounded-full bg-[#fff0e8] px-3 py-1 text-xs font-semibold text-[#a34b26]">
              پیشنهاد ویژه
            </span>
          )}
        </div>

        <div className="my-5 h-px bg-[#eae9e3]" />

        <fieldset>
          <legend className="mb-3 text-sm font-semibold text-[#303b32]">
            انتخاب بسته‌بندی
          </legend>

          <div className="space-y-2">
            {variants.map((variant) => {
              const isSelected = selectedVariantId === variant.id;

              return (
                <label
                  key={variant.id}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border p-3 transition ${
                    isSelected
                      ? "border-[#123f35] bg-[#f4f7f0]"
                      : "border-[#eae9e3] hover:border-[#bdcbbd]"
                  } ${
                    !variant.available ? "cursor-not-allowed opacity-50" : ""
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <input
                      type="radio"
                      name="product-variant"
                      value={variant.id}
                      checked={isSelected}
                      disabled={!variant.available}
                      onChange={() => handleVariantChange(variant.id)}
                      className="h-4 w-4 accent-[#123f35]"
                    />

                    <span className="min-w-0">
                      <span className="block text-sm font-medium text-[#303b32]">
                        {variant.label}
                      </span>

                      {!variant.available && (
                        <span className="mt-1 block text-xs text-[#a34b26]">
                          ناموجود
                        </span>
                      )}
                    </span>
                  </span>

                  {isSelected && (
                    <Check size={18} className="shrink-0 text-[#123f35]" />
                  )}
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-5 flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-[#303b32]">
            تعداد بسته
          </span>

          <div className="flex h-11 items-center rounded-xl border border-[#eae9e3]">
            <button
              type="button"
              onClick={() => handleQuantityChange(quantity - 1)}
              disabled={quantity <= 1}
              aria-label="کاهش تعداد"
              className="flex h-full w-10 items-center justify-center text-[#123f35] transition hover:bg-[#edf4e9] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus size={16} />
            </button>

            <span
              aria-live="polite"
              className="min-w-10 text-center text-sm font-semibold text-[#303b32]"
            >
              {formatPrice(quantity)}
            </span>

            <button
              type="button"
              onClick={() => handleQuantityChange(quantity + 1)}
              disabled={quantity >= 99}
              aria-label="افزایش تعداد"
              className="flex h-full w-10 items-center justify-center text-[#123f35] transition hover:bg-[#edf4e9] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl bg-[#f6f7f2] px-4 py-3">
          <span className="text-sm text-[#62675f]">مبلغ کل</span>
          <span className="text-lg font-bold text-[#123f35]">
            {formatPrice(totalPrice)}{" "}
            <span className="text-xs font-normal">تومان</span>
          </span>
        </div>

        <button
          type="button"
          disabled={!canPurchase}
          onClick={handleAddToCart}
          className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5949] disabled:cursor-not-allowed disabled:bg-[#a7b4a9]"
        >
          <ShoppingCart size={18} />
          {canPurchase ? "افزودن به سبد خرید" : "در حال حاضر ناموجود"}
        </button>

        {feedback && (
          <p
            role="status"
            className="mt-3 rounded-xl bg-[#edf4e9] px-3 py-3 text-xs leading-6 text-[#123f35]"
          >
            {feedback}
          </p>
        )}
      </section>

      {/* نوار خرید ثابت در موبایل */}
      <div className="fixed inset-x-0 bottom-16 z-30 border-t border-[#eae9e3] bg-[#fffefb]/95 px-4 py-3 backdrop-blur-md md:hidden">
        <div className="mx-auto flex max-w-lg items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-[#777970]">مبلغ کل</p>
            <p className="mt-1 truncate text-base font-bold text-[#123f35]">
              {formatPrice(totalPrice)} تومان
            </p>
          </div>

          <button
            type="button"
            disabled={!canPurchase}
            onClick={handleAddToCart}
            className="flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 text-sm font-semibold text-white transition hover:bg-[#1b5949] disabled:cursor-not-allowed disabled:bg-[#a7b4a9]"
          >
            <ShoppingCart size={17} />
            افزودن به سبد
          </button>
        </div>
      </div>
    </>
  );
}
