"use client";

import { usePublicMenu } from "@/features/admin/menus/hooks/use-admin-menus";
import PublicMenuLink from "@/features/navigation/components/PublicMenuLink";

/**
 * Renders footer navigation groups from the active public footer menu.
 */
export default function FooterLinks() {
  const { data: items = [] } = usePublicMenu("footer");

  return (
    <>
      {items.map((item) => (
        <div
          key={item.id}
          className="flex flex-col items-start gap-2 text-[14px]"
        >
          {item.children.length > 0 ? (
            <>
              <h3 className="mb-1 text-base font-bold">
                <PublicMenuLink item={item} />
              </h3>

              {item.children.map((child) => (
                <PublicMenuLink
                  key={child.id}
                  item={child}
                  className="transition-colors hover:text-white"
                />
              ))}
            </>
          ) : (
            <PublicMenuLink
              item={item}
              className="text-base font-bold transition-colors hover:text-white"
            />
          )}
        </div>
      ))}
    </>
  );
}
