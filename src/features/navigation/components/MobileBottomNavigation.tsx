import Link from "next/link";
import {
  Leaf,
  PackageCheck,
  Search,
  ShoppingCart,
  UserRound,
} from "lucide-react";

const items = [
  { title: "خانه", Icon: Leaf, href: "/" },
  { title: "دسته‌ها", Icon: PackageCheck, href: "/categories" },
  { title: "جست‌وجو", Icon: Search, href: "/products" },
  { title: "سبد خرید", Icon: ShoppingCart, href: "/products" },
  { title: "حساب من", Icon: UserRound, href: "/account" },
];

export default function MobileBottomNavigation() {
  return (
    <nav
      aria-label="ناوبری موبایل"
      className="fixed inset-x-0 bottom-0 z-30 grid h-[66px] grid-cols-5 border-t border-[#e8e9e2] bg-[#fffefb]/95 px-2 pb-[env(safe-area-inset-bottom)] pt-1 backdrop-blur-lg sm:hidden"
    >
      {items.map(({ title, Icon, href }, index) => (
        <Link
          href={href}
          key={title}
          className={`flex flex-col items-center justify-center gap-1 text-[13px] ${
            index === 0 ? "font-bold text-[#123f35]" : "text-[#77827b]"
          }`}
        >
          <Icon size={19} strokeWidth={index === 0 ? 2.4 : 1.8} />
          <span>{title}</span>
        </Link>
      ))}
    </nav>
  );
}
