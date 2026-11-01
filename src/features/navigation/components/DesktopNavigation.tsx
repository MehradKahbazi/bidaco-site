import Link from "next/link";

const links = [
  { title: "صفحه اصلی", href: "/", active: true },
  { title: "محصولات", href: "/products" },
  { title: "دسته‌بندی‌ها", href: "/categories" },
  { title: "درباره ما", href: "/about" },
  { title: "وبلاگ", href: "/blog" },
  { title: "تماس با ما", href: "/contact" },
];

export default function DesktopNavigation() {
  return (
    <nav
      aria-label="ناوبری اصلی"
      className="hidden h-full items-center gap-5 text-[15px] text-[#5d6864] lg:flex xl:gap-7"
    >
      {links.map(({ title, href, active }) => (
        <Link
          key={href}
          href={href}
          className={
            active
              ? "relative flex h-full items-center font-bold text-[#123f35] after:absolute after:bottom-3.5 after:left-0 after:right-0 after:h-0.5 after:bg-[#123f35]"
              : "transition-colors hover:text-[#123f35]"
          }
        >
          {title}
        </Link>
      ))}
    </nav>
  );
}
