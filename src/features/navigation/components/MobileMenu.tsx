"use client";

import { useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X, Search, UserRound, ChevronLeft, LogIn } from "lucide-react";

import { usePublicMenu } from "@/features/admin/menus/hooks/use-admin-menus";
import PublicMenuLink from "./PublicMenuLink";

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
};

const subscribe = () => () => {};

const getSnapshot = () => true;

const getServerSnapshot = () => false;

/**
 * Renders the mobile navigation drawer with dynamically managed menu items.
 *
 * Account access and product search remain available independently
 * of the configurable header navigation.
 */
export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const mounted = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const { data: menuItems = [], isPending, isError } = usePublicMenu("header");

  if (!mounted) return null;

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
        {/* Drawer header */}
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

        {/* Scrollable drawer content */}
        <div
          inert={!isOpen}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5"
        >
          {/* Product search */}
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

          {/* Customer account access */}
          <Link
            href="/account"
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
                مشاهده حساب و سفارش‌ها
              </span>
            </span>

            <ChevronLeft size={18} className="text-gray-400" />
          </Link>

          {/* Dynamic public header navigation */}
          <div className="mt-7">
            <h2 className="mb-3 text-xs font-bold tracking-wide text-gray-400">
              منوی فروشگاه
            </h2>

            {isPending && (
              <p className="py-3 text-sm text-gray-400">
                در حال بارگذاری منو...
              </p>
            )}

            {isError && (
              <p className="py-3 text-sm text-red-500">
                دریافت منوی فروشگاه با خطا مواجه شد.
              </p>
            )}

            {!isPending && !isError && menuItems.length === 0 && (
              <p className="py-3 text-sm text-gray-400">
                در حال حاضر منویی ثبت نشده است.
              </p>
            )}

            <div className="space-y-2">
              {menuItems.map((item) => (
                <div key={item.id}>
                  <PublicMenuLink
                    item={item}
                    onClick={onClose}
                    className="flex min-h-12 items-center justify-between rounded-xl bg-[#edf4e9] px-4 text-sm font-semibold text-[#123f35] transition hover:bg-[#e4eddf]"
                  />

                  {item.children.length > 0 && (
                    <div className="mr-3 mt-1 space-y-1 border-r border-[#eae9e3] pr-3">
                      {item.children.map((child) => (
                        <PublicMenuLink
                          key={child.id}
                          item={child}
                          onClick={onClose}
                          className="block rounded-lg px-3 py-2.5 text-sm text-gray-600 transition hover:bg-gray-50 hover:text-[#123f35]"
                        />
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Drawer footer */}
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
