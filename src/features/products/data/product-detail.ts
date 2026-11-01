export type ProductVariant = {
  id: string;
  label: string;
  price: number;
  available: boolean;
};

export type ProductDetailData = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  sku: string;
  category: string;
  categoryHref: string;
  images: string[];
  price: number;
  oldPrice?: number;
  available: boolean;
  description: string;
  specifications: { label: string; value: string }[];
  variants: ProductVariant[];
  relatedProducts: {
    id: string;
    title: string;
    image: string;
    price: number;
    href: string;
  }[];
};

export const productDetails: Record<string, ProductDetailData> = {
  "a4-paper": {
    id: "paper-a4-80",
    slug: "a4-paper",
    title: "کاغذ A4 تحریر ۸۰ گرمی",
    subtitle: "مناسب برای چاپ روزمره، اسناد اداری و استفاده در منزل",
    sku: "PPR-A4-080",
    category: "کاغذ اداری",
    categoryHref: "/category/a4-paper",
    images: [
      "/images/paper-a4.jpg",
      "/images/bulk-paper.jpg",
      "/images/paper-color.jpg",
    ],
    price: 285000,
    oldPrice: 320000,
    available: true,
    description:
      "کاغذ تحریر A4 با گرماژ ۸۰ گرم، انتخابی مناسب برای چاپ اسناد، جزوه‌ها و امور روزمره اداری است. این محصول برای استفاده در پرینترهای سازگار با کاغذ A4 طراحی شده است.",
    specifications: [
      { label: "سایز", value: "A4 — ۲۱۰ × ۲۹۷ میلی‌متر" },
      { label: "گرماژ", value: "۸۰ گرم بر مترمربع" },
      { label: "رنگ", value: "سفید" },
      { label: "نوع کاغذ", value: "تحریر" },
      { label: "کاربرد", value: "چاپ و امور اداری" },
      { label: "بسته‌بندی", value: "بسته ۵۰۰ برگی" },
    ],
    variants: [
      {
        id: "single",
        label: "یک بسته · ۵۰۰ برگ",
        price: 285000,
        available: true,
      },
      {
        id: "five",
        label: "۵ بسته · ۲۵۰۰ برگ",
        price: 1350000,
        available: true,
      },
      {
        id: "ten",
        label: "۱۰ بسته · ۵۰۰۰ برگ",
        price: 2650000,
        available: true,
      },
    ],
    relatedProducts: [
      {
        id: "copy-paper",
        title: "کاغذ فتوکپی",
        image: "/images/product-copy.jpg",
        price: 275000,
        href: "/products/copy-paper",
      },
      {
        id: "color-paper",
        title: "کاغذ رنگی",
        image: "/images/product-color.jpg",
        price: 175000,
        href: "/products/color-paper",
      },
      {
        id: "kraft-paper",
        title: "کاغذ کرافت",
        image: "/images/product-kraft.jpg",
        price: 195000,
        href: "/products/kraft-paper",
      },
    ],
  },
};
