"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import {
  X,
  Search,
  UserRound,
  ChevronDown,
  ChevronLeft,
  PackageSearch,
  Headset,
  FileText,
  ShoppingBag,
  LogIn,
} from "lucide-react";

const categories = [
  {
    title: "انواع کاغذ",
    items: [
      { title: "کاغذ A4", href: "/category/a4-paper" },
      { title: "کاغذ تحریر", href: "/category/writing-paper" },
      { title: "کاغذ رنگی", href: "/category/color-paper" },
    ],
  },
  {
    title: "مقوا و بسته‌بندی",
    items: [
      { title: "مقوا", href: "/category/cardboard" },
      { title: "کاغذ کرافت", href: "/category/kraft-paper" },
      { title: "ملزومات بسته‌بندی", href: "/category/packaging" },
    ],
  },
  {
    title: "لوازم اداری",
    items: [
      { title: "نوشت‌افزار", href: "/category/stationery" },
      { title: "لوازم بایگانی", href: "/category/office-supplies" },
    ],
  },
];

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

const subscribe = () => () => {};

const getSnapshot = () => true;

const getServerSnapshot = () => false;

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  if (!mounted) return null;
  //   useEffect(() => {
  //     if (!isOpen) return;

  //     const previousOverflow = document.body.style.overflow;

  //     const handleKeyDown = (event: KeyboardEvent) => {
  //       if (event.key === "Escape") onClose();
  //     };

  //     document.body.style.overflow = "hidden";
  //     document.addEventListener("keydown", handleKeyDown);

  //     return () => {
  //       document.body.style.overflow = previousOverflow;
  //       document.removeEventListener("keydown", handleKeyDown);
  //     };
  //   }, [isOpen, onClose]);

  return createPortal(
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-9999 transition-[visibility] duration-300 ${
        isOpen ? "visible" : "invisible"
      }`}
    >
      <button
        type="button"
        aria-label="بستن منو"
        tabIndex={isOpen ? 0 : -1}
        onClick={onClose}
        className={`absolute inset-0 h-full w-full bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="منوی فروشگاه"
        className={`absolute inset-y-0 right-0 flex w-[min(86vw,360px)] flex-col overflow-hidden bg-white shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-gray-100 px-5 py-4">
          <Link
            href="/"
            onClick={onClose}
            className="text-xl font-black text-gray-900"
          >
            بیداکو
            <span className="mr-1 text-sm font-medium text-amber-600">
              | فروشگاه کاغذ
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="بستن منو"
            tabIndex={isOpen ? 0 : -1}
            className="flex size-10 items-center justify-center rounded-xl bg-gray-100 text-gray-700 transition hover:bg-gray-200"
          >
            <X size={21} />
          </button>
        </div>

        {/* Scrollable content */}
        <div
          inert={!isOpen}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5"
        >
          {/* Search */}
          <form
            action="/search"
            method="GET"
            className="flex h-12 items-center gap-3 rounded-xl border border-gray-200 bg-gray-50 px-3 focus-within:border-amber-500"
          >
            <Search size={19} className="shrink-0 text-gray-400" />

            <input
              type="search"
              name="q"
              placeholder="دنبال چه محصولی هستید؟"
              aria-label="جستجوی محصولات"
              className="min-w-0 flex-1 bg-transparent text-sm text-gray-800 outline-none placeholder:text-gray-400"
            />
          </form>

          {/* Account */}
          <Link
            href="/login"
            onClick={onClose}
            className="mt-5 flex items-center gap-3 rounded-2xl border border-amber-100 bg-amber-50 p-4"
          >
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-amber-700">
              <UserRound size={22} />
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-gray-900">
                حساب کاربری
              </span>
              <span className="mt-1 block text-xs text-gray-500">
                وارد شوید یا ثبت‌نام کنید
              </span>
            </span>

            <ChevronLeft size={18} className="text-gray-400" />
          </Link>

          {/* Categories */}
          <div className="mt-7">
            <h2 className="mb-3 text-xs font-bold tracking-wide text-gray-400">
              دسته‌بندی محصولات
            </h2>

            <div className="divide-y divide-gray-100">
              {categories.map((category) => {
                const isExpanded = expandedCategory === category.title;

                return (
                  <div key={category.title}>
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() =>
                        setExpandedCategory(isExpanded ? null : category.title)
                      }
                      className="flex min-h-14 w-full items-center justify-between gap-3 py-3 text-right text-sm font-semibold text-gray-800"
                    >
                      <span>{category.title}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 text-gray-400 transition-transform duration-200 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <div className="mb-3 mr-2 space-y-1 border-r-2 border-amber-200 pr-4">
                        {category.items.map((item) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={onClose}
                            className="block rounded-lg px-3 py-2.5 text-sm text-gray-600 transition hover:bg-gray-50 hover:text-amber-700"
                          >
                            {item.title}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div className="mt-7">
            <h2 className="mb-3 text-xs font-bold tracking-wide text-gray-400">
              دسترسی سریع
            </h2>

            <div className="space-y-1">
              <Link
                href="/products"
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
              >
                <ShoppingBag size={19} className="text-gray-400" />
                همه محصولات
              </Link>

              <Link
                href="/orders/track"
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
              >
                <PackageSearch size={19} className="text-gray-400" />
                پیگیری سفارش
              </Link>

              <Link
                href="/contact"
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
              >
                <Headset size={19} className="text-gray-400" />
                تماس با ما
              </Link>

              <Link
                href="/about"
                onClick={onClose}
                className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-700 transition hover:bg-gray-50"
              >
                <FileText size={19} className="text-gray-400" />
                درباره ما
              </Link>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="shrink-0 border-t border-gray-100 bg-gray-50 px-5 py-4">
          <Link
            href="/login"
            onClick={onClose}
            className="flex h-12 items-center justify-center gap-2 rounded-xl bg-gray-900 text-sm font-bold text-white transition hover:bg-gray-800"
          >
            <LogIn size={18} />
            ورود به حساب کاربری
          </Link>

          <p className="mt-3 text-center text-[11px] text-gray-400">
            خرید آسان و مطمئن انواع کاغذ
          </p>
        </div>
      </aside>
    </div>,
    document.body,
  );
}
