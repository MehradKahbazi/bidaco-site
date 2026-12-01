"use client";

import { useMemo, useState } from "react";
import { Check, Minus, Plus, ShoppingCart } from "lucide-react";

import type { StorefrontProductVariant } from "@/features/products/types/product-detail.types";

/**
 * Props accepted by the product purchase panel.
 */
type ProductPurchaseProps = {
  /** Fallback product price when no variant is selected. */
  price: number;
  /** Fallback comparison price when no variant is selected. */
  oldPrice?: number;
  /** Purchase variants returned by the product API. */
  variants: StorefrontProductVariant[];
  /** Whether the product has any available stock. */
  available: boolean;
};

/**
 * Formats a numeric price using Persian locale digits.
 *
 * @param price Numeric price in the store currency.
 * @returns Formatted price string.
 */
const formatPrice = (price: number) =>
  new Intl.NumberFormat("fa-IR").format(price);

/**
 * Returns a valid minimum quantity for a product variant.
 *
 * @param variant Selected product variant.
 * @returns Minimum allowed order quantity.
 */
function getMinimumQuantity(variant?: StorefrontProductVariant): number {
  return Math.max(1, variant?.minOrderQuantity ?? 1);
}

/**
 * Returns a valid quantity increment for a product variant.
 *
 * @param variant Selected product variant.
 * @returns Positive quantity step.
 */
function getQuantityStep(variant?: StorefrontProductVariant): number {
  return Math.max(1, variant?.orderQuantityStep ?? 1);
}

/**
 * Returns the maximum quantity eligible for online payment.
 *
 * @param variant Selected product variant.
 * @returns Maximum online order quantity.
 */
function getMaxOnlineQuantity(variant?: StorefrontProductVariant): number {
  return Math.max(1, variant?.maxOnlineOrderQuantity ?? 1);
}

/**
 * Renders product variant selection, quantity controls and price summary.
 *
 * Quantities above the online purchase limit remain selectable because
 * customers can later choose to submit the entire cart as a bulk request.
 *
 * @param props Product price, availability and variant information.
 * @returns Interactive product purchase panel.
 */
export default function ProductPurchase({
  price,
  oldPrice,
  variants,
  available,
}: ProductPurchaseProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>(() =>
    String(
      variants.find((variant) => variant.isDefault)?.id ??
        variants[0]?.id ??
        "",
    ),
  );

  const [quantity, setQuantity] = useState<number>(() =>
    getMinimumQuantity(
      variants.find((variant) => String(variant.id) === selectedVariantId) ??
        variants.find((variant) => variant.isDefault) ??
        variants[0],
    ),
  );

  const [feedback, setFeedback] = useState("");

  /**
   * Finds the currently selected variant.
   */
  const selectedVariant = useMemo(
    () => variants.find((variant) => String(variant.id) === selectedVariantId),
    [selectedVariantId, variants],
  );

  /** Current selected variant price, with product-level fallback. */
  const unitPrice = Number(selectedVariant?.price ?? price);

  /** Current selected variant comparison price, with product-level fallback. */
  const comparisonPrice = selectedVariant?.comparePrice
    ? Number(selectedVariant.comparePrice)
    : oldPrice;

  /** Total amount before adding the item to the cart. */
  const totalPrice = unitPrice * quantity;

  /** Maximum quantity eligible for online payment. */
  const maxOnlineQuantity = getMaxOnlineQuantity(selectedVariant);

  /** Whether the selected quantity exceeds the online payment limit. */
  const exceedsOnlineLimit = quantity > maxOnlineQuantity;

  /** Whether the selected option can currently be purchased. */
  const canPurchase =
    available && Boolean(selectedVariant?.available) && variants.length > 0;

  /**
   * Updates the selected variant and resets quantity to its minimum.
   *
   * @param variantId Identifier of the selected variant.
   */
  const handleVariantChange = (variantId: string) => {
    const nextVariant = variants.find(
      (variant) => String(variant.id) === variantId,
    );

    setSelectedVariantId(variantId);
    setQuantity(getMinimumQuantity(nextVariant));
    setFeedback("");
  };

  /**
   * Changes quantity while respecting minimum and step.
   *
   * The online limit is intentionally not used as the quantity maximum,
   * because quantities above that limit may become bulk requests.
   *
   * @param direction Quantity adjustment direction.
   */
  const handleQuantityChange = (direction: "increase" | "decrease") => {
    const minimum = getMinimumQuantity(selectedVariant);
    const step = getQuantityStep(selectedVariant);

    const nextQuantity =
      direction === "increase"
        ? quantity + step
        : Math.max(minimum, quantity - step);

    setQuantity(Math.min(999, nextQuantity));
    setFeedback("");
  };

  /**
   * Displays a temporary local confirmation.
   *
   * This does not send a cart request; real cart integration is intentionally
   * deferred to the cart integration stage.
   */
  const handleAddToCart = () => {
    if (!canPurchase || !selectedVariant) {
      return;
    }

    setFeedback(
      `${selectedVariant.label}، تعداد ${formatPrice(quantity)} عدد، به‌صورت آزمایشی انتخاب شد.`,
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

            {comparisonPrice !== undefined && comparisonPrice > unitPrice && (
              <p className="mt-1 text-sm text-[#9a9b94] line-through">
                {formatPrice(comparisonPrice)} تومان
              </p>
            )}
          </div>

          {comparisonPrice !== undefined && comparisonPrice > unitPrice && (
            <span className="rounded-full bg-[#fff0e8] px-3 py-1 text-xs font-semibold text-[#a34b26]">
              پیشنهاد ویژه
            </span>
          )}
        </div>

        <div className="my-5 h-px bg-[#eae9e3]" />

        {variants.length > 0 ? (
          <fieldset>
            <legend className="mb-3 text-sm font-semibold text-[#303b32]">
              انتخاب بسته‌بندی
            </legend>

            <div className="space-y-2">
              {variants.map((variant) => {
                const isSelected = String(variant.id) === selectedVariantId;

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
                        value={String(variant.id)}
                        checked={isSelected}
                        disabled={!variant.available}
                        onChange={() => handleVariantChange(String(variant.id))}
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

                    <span className="flex shrink-0 items-center gap-2">
                      <span className="text-xs font-medium text-[#62675f]">
                        {formatPrice(Number(variant.price))} تومان
                      </span>

                      {isSelected && (
                        <Check size={18} className="shrink-0 text-[#123f35]" />
                      )}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
        ) : (
          <p className="rounded-xl bg-[#f8f8f4] px-4 py-3 text-sm text-[#777970]">
            در حال حاضر گزینه‌ای برای خرید این محصول ثبت نشده است.
          </p>
        )}

        {selectedVariant && (
          <div className="mt-4 rounded-xl border border-[#eae9e3] bg-[#f8f8f4] px-4 py-3">
            <p className="text-xs leading-6 text-[#62675f]">
              حداکثر تعداد خرید آنلاین این بسته:
              <span className="mx-1 font-bold text-[#123f35]">
                {formatPrice(maxOnlineQuantity)}
              </span>
              عدد
            </p>

            <p className="mt-1 text-xs leading-6 text-[#777970]">
              برای تعداد بیشتر می‌توانید درخواست خرید عمده ثبت کنید.
            </p>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between gap-4">
          <span className="text-sm font-semibold text-[#303b32]">تعداد</span>

          <div className="flex h-11 items-center rounded-xl border border-[#eae9e3]">
            <button
              type="button"
              onClick={() => handleQuantityChange("decrease")}
              disabled={quantity <= getMinimumQuantity(selectedVariant)}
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
              onClick={() => handleQuantityChange("increase")}
              disabled={quantity >= 999}
              aria-label="افزایش تعداد"
              className="flex h-full w-10 items-center justify-center text-[#123f35] transition hover:bg-[#edf4e9] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={16} />
            </button>
          </div>
        </div>

        {exceedsOnlineLimit && (
          <div
            role="status"
            className="mt-3 rounded-xl border border-[#ead8b8] bg-[#fff9ed] px-4 py-3"
          >
            <p className="text-xs font-semibold leading-6 text-[#8a5a16]">
              تعداد انتخاب‌شده بیشتر از سقف خرید آنلاین است.
            </p>
            <p className="mt-1 text-xs leading-6 text-[#8a5a16]">
              در سبد خرید می‌توانید بین خرید آنلاین تا سقف مجاز یا ثبت کل سبد
              به‌صورت درخواست عمده انتخاب کنید.
            </p>
          </div>
        )}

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
