"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  UserRound,
  ShoppingBag,
  MapPin,
  Heart,
  ClipboardList,
  ChevronLeft,
} from "lucide-react";

const accountLinks = [
  { label: "پروفایل من", href: "/account", icon: UserRound },
  { label: "سفارش‌های من", href: "/account/orders", icon: ShoppingBag },
  {
    label: "درخواست‌های عمده",
    href: "/account/bulk-order-requests",
    icon: ClipboardList,
  },
  { label: "آدرس‌های من", href: "/account/addresses", icon: MapPin },
  { label: "علاقه‌مندی‌ها", href: "/wishlist", icon: Heart },
];

/**
 * Renders navigation links for the customer account area.
 *
 * @returns Customer account sidebar.
 */
export default function AccountSidebar() {
  const pathname = usePathname();

  /**
   * Checks whether an account navigation link is active.
   *
   * @param href - Link destination.
   * @returns Whether the current route matches the link.
   */
  function isActive(href: string): boolean {
    if (href === "/account") {
      return pathname === "/account";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <aside className="w-full min-w-0 rounded-2xl border border-[#eae9e3] bg-white p-3 sm:p-4">
      <div className="hidden border-b border-[#eae9e3] pb-4 md:block">
        <p className="font-bold text-[#123f35]">حساب کاربری</p>
        <p className="mt-1 text-xs text-gray-500">مدیریت حساب و سفارش‌ها</p>
      </div>

      <nav
        aria-label="منوی حساب کاربری"
        className="grid grid-cols-2 gap-2 md:flex md:flex-col md:gap-1"
      >
        {accountLinks.map(({ label, href, icon: Icon }) => {
          const active = isActive(href);

          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={[
                "flex min-w-0 items-center gap-3 rounded-xl border p-3 transition-colors",
                "md:border-transparent md:px-3 md:py-3",
                active
                  ? "border-[#dce8d6] bg-[#edf4e9] text-[#123f35]"
                  : "border-[#eae9e3] bg-white text-gray-600 hover:bg-gray-50",
              ].join(" ")}
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#f3f5ed]">
                <Icon size={18} />
              </span>

              <span className="min-w-0 text-sm font-medium leading-5">
                {label}
              </span>

              <ChevronLeft
                size={16}
                className="mr-auto hidden shrink-0 md:block"
              />
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
