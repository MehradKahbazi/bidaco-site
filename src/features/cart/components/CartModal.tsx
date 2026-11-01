"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import {
  X,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  ArrowLeft,
  PackageCheck,
} from "lucide-react";
import Link from "next/link";

type CartItem = {
  id: number;
  title: string;
  subtitle: string;
  price: number;
  image: string;
  quantity: number;
};

type CartModalProps = {
  isOpen: boolean;
  onClose: () => void;
};

const initialItems: CartItem[] = [
  {
    id: 1,
    title: "کاغذ A4 کپی مکس",
    subtitle: "بسته ۵۰۰ برگی · ۸۰ گرم",
    price: 285000,
    image: "/images/paper-a4.jpg",
    quantity: 2,
  },
  {
    id: 2,
    title: "کاغذ رنگی فانتزی",
    subtitle: "بسته ۱۰۰ برگی · رنگی",
    price: 175000,
    image: "/images/paper-color.jpg",
    quantity: 1,
  },
];

const subscribe = () => () => {};

const getSnapshot = () => true;

const getServerSnapshot = () => false;

const formatPrice = (price: number) => `${price.toLocaleString("fa-IR")} تومان`;

export default function CartModal({ isOpen, onClose }: CartModalProps) {
  const [items, setItems] = useState(initialItems);

  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const updateQuantity = (id: number, delta: number) => {
    setItems((current) =>
      current
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (id: number) => {
    setItems((current) => current.filter((item) => item.id !== id));
  };

  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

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
        {/* Header */}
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
                {totalQuantity.toLocaleString("fa-IR")} عدد محصول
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

        {/* Items */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-2 sm:px-6">
          {items.length === 0 ? (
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
              {items.map((item) => (
                <article
                  key={item.id}
                  className="flex gap-3 py-4 sm:gap-4 sm:py-5"
                >
                  <div className="flex size-[88px] shrink-0 items-center justify-center overflow-hidden rounded-xl bg-[#f3f0ea] sm:size-[100px]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="size-full object-contain p-2"
                    />
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold leading-6 text-gray-900">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-gray-500">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex h-9 items-center rounded-lg border border-[#eae9e3]">
                        <button
                          type="button"
                          aria-label={`کاهش تعداد ${item.title}`}
                          onClick={() => updateQuantity(item.id, -1)}
                          className="flex size-8 items-center justify-center text-gray-600 hover:text-gray-900"
                        >
                          <Minus size={14} />
                        </button>

                        <span className="min-w-6 text-center text-sm font-bold tabular-nums">
                          {item.quantity.toLocaleString("fa-IR")}
                        </span>

                        <button
                          type="button"
                          aria-label={`افزایش تعداد ${item.title}`}
                          onClick={() => updateQuantity(item.id, 1)}
                          className="flex size-8 items-center justify-center text-gray-600 hover:text-gray-900"
                        >
                          <Plus size={14} />
                        </button>
                      </div>

                      <span className="text-sm font-black text-gray-900">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="flex w-fit items-center gap-1 text-xs text-gray-400 transition hover:text-red-600"
                    >
                      <Trash2 size={14} />
                      حذف محصول
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="shrink-0 border-t border-[#eae9e3] bg-white px-4 py-4 sm:px-6">
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm text-gray-500">مبلغ کل</span>
              <span className="text-lg font-black text-gray-900">
                {formatPrice(totalPrice)}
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
                تسویه حساب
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
