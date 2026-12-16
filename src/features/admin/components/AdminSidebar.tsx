"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  Tags,
  SlidersHorizontal,
  Warehouse,
  ShoppingCart,
  TicketPercent,
  Users,
  FileText,
  FolderOpen,
  Image,
  HelpCircle,
  PanelsTopLeft,
  Menu,
  Star,
  Mail,
  Settings,
  Truck,
  CreditCard,
  ShieldCheck,
  X,
  ChevronLeft,
  Building2,
  ClipboardList,
} from "lucide-react";

import { UserRole } from "@/features/account/types/auth-api.types";

type AdminSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
  role: UserRole;
  permissions: string[];
};

const menuGroups = [
  {
    title: "نمای کلی",
    items: [{ label: "داشبورد", href: "/admin", icon: LayoutDashboard }],
  },
  {
    title: "فروش و محصولات",
    items: [
      { label: "محصولات", href: "/admin/products", icon: Package },
      { label: "دسته‌بندی‌ها", href: "/admin/categories", icon: Tags },
      { label: "ویژگی‌ها", href: "/admin/attributes", icon: SlidersHorizontal },
      { label: "موجودی انبار", href: "/admin/inventory", icon: Warehouse },
      { label: "مدیریت انبارها", href: "/admin/warehouses", icon: Building2 },
      { label: "سفارش‌ها", href: "/admin/orders", icon: ShoppingCart },
      {
        label: "درخواست‌های خرید عمده",
        href: "/admin/bulk-order-requests",
        icon: ClipboardList,
      },
      { label: "تخفیف‌ها", href: "/admin/discounts", icon: TicketPercent },
    ],
  },
  {
    title: "مشتریان",
    items: [{ label: "فهرست مشتریان", href: "/admin/customers", icon: Users }],
  },
  {
    title: "مدیریت محتوا",
    items: [
      { label: "مقالات وبلاگ", href: "/admin/blog", icon: FileText },
      {
        label: "دسته‌بندی مقالات",
        href: "/admin/blog-categories",
        icon: FolderOpen,
      },
      { label: "صفحات ثابت", href: "/admin/pages", icon: FileText },
      { label: "بنرها", href: "/admin/banners", icon: Image },
      { label: "سؤالات متداول", href: "/admin/faqs", icon: HelpCircle },
      { label: "صفحه اصلی", href: "/admin/homepage", icon: PanelsTopLeft },
      { label: "منوها", href: "/admin/menus", icon: Menu },
    ],
  },
  {
    title: "بازاریابی",
    items: [
      { label: "نظرات و امتیازها", href: "/admin/reviews", icon: Star },
      { label: "خبرنامه", href: "/admin/newsletter", icon: Mail },
    ],
  },
  {
    title: "تنظیمات",
    items: [
      { label: "عمومی", href: "/admin/settings/general", icon: Settings },
      { label: "روش‌های ارسال", href: "/admin/settings/shipping", icon: Truck },
      {
        label: "روش‌های پرداخت",
        href: "/admin/settings/payment",
        icon: CreditCard,
      },
      {
        label: "کاربران و دسترسی‌ها",
        href: "/admin/settings/users",
        icon: ShieldCheck,
      },
    ],
  },
];

/**
 * Returns the permission required to display a navigation item.
 *
 * @param href - Administrative page URL.
 * @returns Required permission code, or null for administrator-only pages.
 */
function getRequiredPermission(href: string): string | null {
  const rules: Record<string, string> = {
    "/admin/products": "products.read",
    "/admin/categories": "categories.read",
    "/admin/attributes": "attributes.read",
    "/admin/inventory": "inventory.read",
    "/admin/warehouses": "warehouses.read",
    "/admin/orders": "orders.read",
    "/admin/bulk-order-requests": "bulk-order-requests.read",
    "/admin/discounts": "discounts.read",
    "/admin/blog": "blog.read",
    "/admin/blog-categories": "blog.read",
    "/admin/pages": "pages.read",
    "/admin/banners": "media.read",
    "/admin/faqs": "pages.read",
    "/admin/homepage": "pages.update",
    "/admin/menus": "pages.update",
    "/admin/reviews": "reviews.read",
    "/admin/settings/shipping": "shipping.read",
    "/admin/settings/payment": "payments.read",
  };

  return rules[href] ?? null;
}

/**
 * Determines whether a user can see a navigation item.
 *
 * @param href - Administrative page URL.
 * @param role - Current user's role.
 * @param permissions - Assigned permission codes.
 * @returns Whether the navigation item should be displayed.
 */
function canAccessMenuItem(
  href: string,
  role: UserRole,
  permissions: string[],
): boolean {
  if (role === UserRole.ADMIN) {
    return true;
  }
  if (href === "/admin/inventory") {
    return (
      permissions.includes("inventory.read") &&
      permissions.includes("warehouses.read")
    );
  }

  if (href === "/admin" || href === "/admin/customers") {
    return false;
  }

  const requiredPermission = getRequiredPermission(href);

  return (
    requiredPermission !== null && permissions.includes(requiredPermission)
  );
}

/**
 * Renders the role-aware administrative sidebar.
 *
 * @param props - Sidebar visibility and authorization context.
 * @returns Filtered administrative navigation.
 */
export default function AdminSidebar({
  isOpen,
  onClose,
  role,
  permissions,
}: AdminSidebarProps) {
  const pathname = usePathname();

  const visibleGroups = menuGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) =>
        canAccessMenuItem(item.href, role, permissions),
      ),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <aside
      className={`fixed inset-y-0 right-0 z-50 flex w-64 flex-col border-l border-[#eae9e3] bg-white transition-transform duration-300 lg:translate-x-0 ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-[#eae9e3] px-5">
        <Link
          href="/admin"
          onClick={onClose}
          className="flex items-center gap-3"
        >
          <span className="grid size-10 place-items-center rounded-xl bg-[#123f35] text-lg font-black text-white">
            ب
          </span>

          <span>
            <span className="block font-black text-[#123f35]">بیداکو</span>
            <span className="text-xs text-gray-400">
              {role === UserRole.ADMIN ? "پنل مدیریت" : "پنل کاربری کارکنان"}
            </span>
          </span>
        </Link>

        <button
          type="button"
          onClick={onClose}
          aria-label="بستن منو"
          className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 lg:hidden"
        >
          <X size={20} />
        </button>
      </div>

      <nav className="min-h-0 flex-1 space-y-6 overflow-y-auto px-3 py-5">
        {visibleGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-2 px-3 text-[11px] font-bold text-gray-400">
              {group.title}
            </h3>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname === item.href ||
                      pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`group flex min-h-10 items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                      isActive
                        ? "bg-[#edf4e9] font-bold text-[#123f35]"
                        : "text-gray-600 hover:bg-gray-50 hover:text-[#123f35]"
                    }`}
                  >
                    <Icon
                      size={18}
                      className={
                        isActive
                          ? "text-[#456b50]"
                          : "text-gray-400 group-hover:text-[#456b50]"
                      }
                    />

                    <span className="min-w-0 flex-1">{item.label}</span>

                    {isActive && (
                      <ChevronLeft size={15} className="text-[#78936e]" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="shrink-0 border-t border-[#eae9e3] p-4">
        <Link
          href="/"
          className="flex items-center justify-center gap-2 rounded-xl bg-[#f7f8f5] px-3 py-3 text-sm font-semibold text-[#456b50] transition hover:bg-[#edf4e9]"
        >
          مشاهده فروشگاه
          <ChevronLeft size={16} />
        </Link>
      </div>
    </aside>
  );
}
