"use client";

import { usePublicMenu } from "@/features/admin/menus/hooks/use-admin-menus";

import PublicMenuLink from "./PublicMenuLink";

/**
 * Renders the header navigation using the active public menu configuration.
 *
 * Root items with children expose a dropdown menu on hover or keyboard focus.
 */
export default function DesktopNavigation() {
  const { data: items = [] } = usePublicMenu("header");

  return (
    <nav
      aria-label="ناوبری اصلی"
      className="hidden h-full items-center gap-5 text-[15px] text-[#5d6864] lg:flex xl:gap-7"
    >
      {items.map((item) => (
        <div key={item.id} className="group relative flex h-full items-center">
          <PublicMenuLink
            item={item}
            className="relative flex h-full items-center gap-1 transition-colors hover:text-[#123f35] group-hover:text-[#123f35]"
          />

          {item.children.length > 0 && (
            <div className="invisible absolute right-0 top-full z-50 min-w-52 translate-y-2 rounded-xl border border-[#eae9e3] bg-white p-2 opacity-0 shadow-lg transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
              {item.children.map((child) => (
                <PublicMenuLink
                  key={child.id}
                  item={child}
                  className="block rounded-lg px-3 py-2.5 text-sm text-[#5d6864] transition-colors hover:bg-[#f5f4ef] hover:text-[#123f35]"
                />
              ))}
            </div>
          )}
        </div>
      ))}
    </nav>
  );
}
