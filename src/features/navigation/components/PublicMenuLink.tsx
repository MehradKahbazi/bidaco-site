import Link from "next/link";
import type { MouseEventHandler } from "react";

import type { PublicMenuItem } from "@/features/admin/menus/types/menu.types";

type PublicMenuLinkProps = {
  item: PublicMenuItem;
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

/**
 * Renders a public menu item using the appropriate link behavior.
 *
 * Internal URLs use Next.js navigation, while external URLs use
 * standard anchors with safe new-tab attributes when requested.
 */
export default function PublicMenuLink({
  item,
  className,
  onClick,
}: PublicMenuLinkProps) {
  const target = item.openInNewTab ? "_blank" : undefined;
  const rel = item.openInNewTab ? "noopener noreferrer" : undefined;

  if (item.type === "external") {
    return (
      <a
        href={item.url}
        target={target}
        rel={rel}
        onClick={onClick}
        className={className}
      >
        {item.title}
      </a>
    );
  }

  return (
    <Link
      href={item.url}
      target={target}
      rel={rel}
      onClick={onClick}
      className={className}
    >
      {item.title}
    </Link>
  );
}
