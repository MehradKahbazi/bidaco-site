import type { LegacyAdminProduct } from "../types/product.types";

/**
 * Temporary legacy mock products retained for the original product form.
 *
 * The products listing no longer consumes this array; it loads records from
 * the authenticated admin API. This data remains only because the edit form
 * has not yet been replaced with its backend-connected implementation.
 *
 * @deprecated Remove after the product create/edit form is connected.
 */
export const mockAdminProducts: LegacyAdminProduct[] = [
  {
    id: "PRD-1001",
    title: "کاغذ تحریر A4",
    slug: "a4-paper",
    sku: "PAP-A4-001",
    category: "کاغذ تحریر",
    price: 250000,
    stock: 125,
    status: "published",
    image: "/images/product-copy.jpg",
    createdAt: "۱۴۰۵/۰۷/۲۸",
  },
  {
    id: "PRD-1002",
    title: "کاغذ رنگی A4",
    slug: "colored-a4-paper",
    sku: "PAP-CLR-002",
    category: "کاغذ رنگی",
    price: 120000,
    stock: 8,
    status: "published",
    image: "/images/paper-color.jpg",
    createdAt: "۱۴۰۵/۰۷/۲۹",
  },
  {
    id: "PRD-1003",
    title: "کاغذ اداری A4",
    slug: "office-a4-paper",
    sku: "PAP-OFF-003",
    category: "کاغذ اداری",
    price: 280000,
    stock: 0,
    status: "draft",
    image: "/images/paper-a4.jpg",
    createdAt: "۱۴۰۵/۰۷/۳۰",
  },
  {
    id: "PRD-1004",
    title: "کاغذ کرافت بسته‌بندی",
    slug: "kraft-paper",
    sku: "PAP-KRF-004",
    category: "کاغذ بسته‌بندی",
    price: 165000,
    stock: 42,
    status: "published",
    image: "/images/paper-kraft.jpg",
    createdAt: "۱۴۰۵/۰۸/۰۱",
  },
  {
    id: "PRD-1005",
    title: "مقوای رنگی",
    slug: "colored-cardboard",
    sku: "CRD-CLR-005",
    category: "مقوا",
    price: 95000,
    stock: 16,
    status: "draft",
    createdAt: "۱۴۰۵/۰۸/۰۱",
  },
  {
    id: "PRD-1006",
    title: "کاغذ گلاسه A4",
    slug: "glossy-a4-paper",
    sku: "PAP-GLS-006",
    category: "کاغذ گلاسه",
    price: 320000,
    stock: 3,
    status: "published",
    createdAt: "۱۴۰۵/۰۸/۰۲",
  },
  {
    id: "PRD-1007",
    title: "پاکت کرافت",
    slug: "kraft-envelope",
    sku: "ENV-KRF-007",
    category: "پاکت",
    price: 75000,
    stock: 0,
    status: "archived",
    createdAt: "۱۴۰۵/۰۸/۰۲",
  },
];
