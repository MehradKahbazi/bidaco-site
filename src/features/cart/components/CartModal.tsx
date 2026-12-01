"use client";

import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  ArrowLeft,
  LoaderCircle,
  Minus,
  PackageCheck,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";

import {
  useCart,
  useRemoveCartItem,
  useUpdateCartItem,
} from "../hooks/cart.queries";

type CartModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const subscribe = () => () => {};

const getSnapshot = () => true;

const getServerSnapshot = () => false;

/**
 * Formats a numeric price using Persian locale digits.
 *
 * @param price Price in the store currency.
 * @returns Formatted price with currency label.
 */
const formatPrice = (price: number) =>
  `${new Intl.NumberFormat("fa-IR").format(price)} تومان`;

/**
 * Renders the customer's persisted shopping cart in a modal.
 *
 * Cart data is retrieved from the backend and synchronized through
 * TanStack Query. Quantity changes respect the selected variant's
 * minimum order quantity and quantity increment.
 *
 * @param props Modal visibility and close callback.
 * @returns Shopping cart modal.
 */
export default function CartModal({ isOpen, onClose }: CartModalProps) {
  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const cartQuery = useCart(isOpen);
  const updateMutation = useUpdateCartItem();
  const removeMutation = useRemoveCartItem();

  const cart = cartQuery.data;
  const items = cart?.items ?? [];

  const isUpdating = updateMutation.isPending || removeMutation.isPending;

  const mutationError =
    updateMutation.error?.message ?? removeMutation.error?.message;

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  /**
   * Changes a cart item's total quantity by its configured quantity step.
   *
   * @param itemId Cart item identifier.
   * @param quantity Current total quantity.
   * @param minimum Minimum order quantity.
   * @param step Quantity increment.
   * @param direction Quantity adjustment direction.
   */
  const changeQuantity = (
    itemId: number,
    quantity: number,
    minimum: number,
    step: number,
    direction: "increase" | "decrease",
  ) => {
    const nextQuantity =
      direction === "increase"
        ? quantity + step
        : Math.max(minimum, quantity - step);

    if (nextQuantity === quantity) return;

    updateMutation.mutate({
      itemId,
      payload: {
        quantity: nextQuantity,
      },
    });
  };

  /**
   * Removes a cart item.
   *
   * @param itemId Cart item identifier.
   */
  const handleRemoveItem = (itemId: number) => {
    removeMutation.mutate(itemId);
  };

  if (!mounted) return null;

  return createPortal(
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-[10000] flex items-center justify-center p-3 transition-[visibility] duration-200 sm:p-6 ${
        isOpen ? "visible" : "invisible"
      }`}
    >
      <button
        type="button"
        tabIndex={isOpen ? 0 : -1}
        aria-label="بستن سبد خرید"
        onClick={onClose}
        className={`absolute inset-0 bg-black/45 transition-opacity duration-200 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-modal-title"
        className={`relative flex max-h-[90dvh] w-full max-w-[560px] flex-col overflow-hidden rounded-2xl bg-[#fffefb] shadow-2xl transition-all duration-200 ${
          isOpen
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-3 scale-[0.98] opacity-0"
        }`}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-[#eae9e3] px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-[#f3f0ea] text-[#806b4c]">
              <ShoppingBag size={22} />
            </div>

            <div>
              <h2
                id="cart-modal-title"
                className="text-base font-black text-gray-900"
              >
                سبد خرید
              </h2>

              <p className="mt-1 text-xs text-gray-500">
                {cartQuery.isLoading
                  ? "در حال دریافت اطلاعات..."
                  : `${(cart?.summary.totalQuantity ?? 0).toLocaleString("fa-IR")} عدد محصول`}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="flex size-10 items-center justify-center rounded-xl text-gray-500 transition hover:bg-gray-100 hover:text-gray-900"
          >
            <X size={21} />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-2 sm:px-6">
          {cartQuery.isLoading ? (
            <div className="flex min-h-64 flex-col items-center justify-center gap-3 text-gray-500">
              <LoaderCircle size={28} className="animate-spin text-[#123f35]" />
              <p className="text-sm">در حال دریافت سبد خرید...</p>
            </div>
          ) : cartQuery.isError ? (
            <div className="flex min-h-64 flex-col items-center justify-center text-center">
              <div className="flex size-16 items-center justify-center rounded-full bg-[#f3f0ea] text-[#806b4c]">
                <ShoppingBag size={28} />
              </div>

              <p className="mt-4 font-bold text-gray-900">
                دریافت سبد خرید امکان‌پذیر نیست
              </p>

              <p className="mt-2 max-w-xs text-sm leading-6 text-gray-500">
                {cartQuery.error.message}
              </p>

              <button
                type="button"
                onClick={() => cartQuery.refetch()}
                className="mt-5 rounded-xl bg-[#123f35] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1b5949]"
              >
                تلاش مجدد
              </button>

              <Link
                href="/login"
                onClick={onClose}
                className="mt-4 text-xs font-medium text-[#123f35] underline underline-offset-4"
              >
                ورود به حساب کاربری
              </Link>
            </div>
          ) : items.length === 0 ? (
            <div className="flex min-h-64 flex-col items-center justify-center text-center">
              <div className="flex size-16 items-center justify-center rounded-full bg-[#f3f0ea] text-[#806b4c]">
                <ShoppingBag size={28} />
              </div>

              <p className="mt-4 font-bold text-gray-900">
                سبد خرید شما خالی است
              </p>

              <p className="mt-2 text-sm text-gray-500">
                محصولات موردنظرتان را به سبد خرید اضافه کنید.
              </p>

              <button
                type="button"
                onClick={onClose}
                className="mt-5 rounded-xl bg-gray-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-gray-800"
              >
                ادامه خرید
              </button>
            </div>
          ) : (
            <div className="divide-y divide-[#eeece6]">
              {items.map((item) => {
                const minimum = item.variant.minOrderQuantity;
                const step = item.variant.orderQuantityStep;

                const exceedsOnlineLimit =
                  item.quantity > item.variant.maxOnlineOrderQuantity;

                return (
                  <article
                    key={item.id}
                    className="flex gap-3 py-4 sm:gap-4 sm:py-5"
                  >
                    <div className="flex size-[76px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f3f0ea] text-[#806b4c] sm:size-[88px]">
                      <ShoppingBag size={30} />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-bold leading-6 text-gray-900">
                          {item.variant.product.name}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500">
                          کد محصول: {item.variant.sku}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {formatPrice(item.unitPrice)} برای هر عدد
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex h-9 items-center rounded-lg border border-[#eae9e3]">
                          <button
                            type="button"
                            aria-label={`کاهش تعداد ${item.variant.product.name}`}
                            disabled={isUpdating || item.quantity <= minimum}
                            onClick={() =>
                              changeQuantity(
                                item.id,
                                item.quantity,
                                minimum,
                                step,
                                "decrease",
                              )
                            }
                            className="flex size-8 items-center justify-center text-gray-600 transition hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="min-w-8 text-center text-sm font-bold tabular-nums">
                            {item.quantity.toLocaleString("fa-IR")}
                          </span>

                          <button
                            type="button"
                            aria-label={`افزایش تعداد ${item.variant.product.name}`}
                            disabled={isUpdating}
                            onClick={() =>
                              changeQuantity(
                                item.id,
                                item.quantity,
                                minimum,
                                step,
                                "increase",
                              )
                            }
                            className="flex size-8 items-center justify-center text-gray-600 transition hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-40"
                          >
                            <Plus size={14} />
                          </button>
                        </div>

                        <span className="text-sm font-black text-gray-900">
                          {formatPrice(item.totalPrice)}
                        </span>
                      </div>

                      {exceedsOnlineLimit && (
                        <p className="rounded-lg bg-[#fff9ed] px-3 py-2 text-xs leading-5 text-[#8a5a16]">
                          تعداد این محصول از سقف خرید آنلاین (
                          {item.variant.maxOnlineOrderQuantity.toLocaleString(
                            "fa-IR",
                          )}{" "}
                          عدد) بیشتر است.
                        </p>
                      )}

                      <button
                        type="button"
                        disabled={isUpdating}
                        onClick={() => handleRemoveItem(item.id)}
                        className="flex w-fit items-center gap-1 text-xs text-gray-400 transition hover:text-red-600 disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Trash2 size={14} />
                        حذف محصول
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {mutationError && (
            <p
              role="alert"
              className="my-3 rounded-xl bg-red-50 px-3 py-3 text-xs leading-6 text-red-700"
            >
              {mutationError}
            </p>
          )}

          {isUpdating && (
            <div className="flex items-center justify-center gap-2 py-3 text-xs text-gray-500">
              <LoaderCircle size={16} className="animate-spin" />
              در حال به‌روزرسانی سبد خرید...
            </div>
          )}
        </div>

        {items.length > 0 && !cartQuery.isError && (
          <div className="shrink-0 border-t border-[#eae9e3] bg-white px-4 py-4 sm:px-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-500">مبلغ کل</span>

              <span className="text-lg font-black text-gray-900">
                {formatPrice(cart?.summary.subtotal ?? 0)}
              </span>
            </div>

            <div className="mb-4 flex items-center gap-2 rounded-xl bg-[#f5f3ed] px-3 py-3 text-xs leading-5 text-gray-600">
              <PackageCheck size={19} className="shrink-0 text-[#806b4c]" />
              هزینه ارسال در مرحله ثبت سفارش محاسبه می‌شود.
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex h-12 flex-1 items-center justify-center rounded-xl border border-[#e5e2d9] text-sm font-bold text-gray-700 transition hover:bg-gray-50"
              >
                ادامه خرید
              </button>

              <Link
                href="/checkout"
                onClick={onClose}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-gray-900 text-sm font-bold text-white transition hover:bg-gray-800"
              >
                ادامه فرایند خرید
                <ArrowLeft size={17} />
              </Link>
            </div>
          </div>
        )}
      </section>
    </div>,
    document.body,
  );
}
