import Link from "next/link";

const groups = [
  {
    title: "راهنمای مشتریان",
    links: [
      { title: "سوالات متداول", href: "/faq" },
      { title: "شرایط و قوانین", href: "/terms" },
      { title: "حریم خصوصی", href: "/privacy" },
      { title: "راهنمای خرید", href: "/guide" },
    ],
  },
  {
    title: "دسترسی سریع",
    links: [
      { title: "محصولات", href: "#products" },
      { title: "دسته‌بندی‌ها", href: "#categories" },
      { title: "درباره ما", href: "#about" },
      { title: "تماس با ما", href: "#contact" },
    ],
  },
];

export default function FooterLinks() {
  return (
    <>
      {groups.map((group) => (
        <div
          key={group.title}
          className="flex flex-col items-start gap-2 text-[14px]"
        >
          <h3 className="mb-1 text-base font-bold">{group.title}</h3>

          {group.links.map((link) => (
            <Link key={link.title} href={link.href}>
              {link.title}
            </Link>
          ))}
        </div>
      ))}
    </>
  );
}
