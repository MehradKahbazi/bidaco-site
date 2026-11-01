export type CategoryProduct = {
  id: string;
  slug: string;
  title: string;
  image: string;
  price: number;
  oldPrice?: number;
  available: boolean;
  size: string;
  grammage: number;
  brand: string;
};

export type CategoryPageData = {
  slug: string;
  title: string;
  description: string;
  image: string;
  products: CategoryProduct[];
};

const paperProducts: CategoryProduct[] = [
  {
    id: "a4-80",
    slug: "a4-paper",
    title: "کاغذ A4 تحریر ۸۰ گرمی",
    image: "/images/product-a4.jpg",
    price: 285000,
    oldPrice: 320000,
    available: true,
    size: "A4",
    grammage: 80,
    brand: "عمومی",
  },
  {
    id: "copy-paper",
    slug: "copy-paper",
    title: "کاغذ فتوکپی سفید",
    image: "/images/product-copy.jpg",
    price: 275000,
    available: true,
    size: "A4",
    grammage: 80,
    brand: "عمومی",
  },
  {
    id: "color-paper",
    slug: "color-paper",
    title: "کاغذ رنگی",
    image: "/images/product-color.jpg",
    price: 175000,
    available: true,
    size: "A4",
    grammage: 80,
    brand: "عمومی",
  },
  {
    id: "kraft-paper",
    slug: "kraft-paper",
    title: "کاغذ کرافت",
    image: "/images/product-kraft.jpg",
    price: 195000,
    available: false,
    size: "A4",
    grammage: 120,
    brand: "عمومی",
  },
  {
    id: "a4-bulk",
    slug: "a4-paper-bulk",
    title: "کاغذ اداری بسته اقتصادی",
    image: "/images/product-a4.jpg",
    price: 1350000,
    oldPrice: 1500000,
    available: true,
    size: "A4",
    grammage: 80,
    brand: "عمومی",
  },
  {
    id: "graphic-paper",
    slug: "graphic-paper",
    title: "کاغذ مناسب چاپ گرافیکی",
    image: "/images/product-color.jpg",
    price: 350000,
    available: true,
    size: "A3",
    grammage: 120,
    brand: "عمومی",
  },
];

export const categoryPages: Record<string, CategoryPageData> = {
  "a4-paper": {
    slug: "a4-paper",
    title: "کاغذ اداری",
    description:
      "انواع کاغذ مناسب چاپ، امور اداری و استفاده روزمره را بررسی و مقایسه کنید.",
    image: "/images/cat-copy.jpg",
    products: paperProducts,
  },
  "writing-paper": {
    slug: "writing-paper",
    title: "کاغذ تحریر",
    description:
      "کاغذهای مناسب نوشتن، جزوه، چاپ و استفاده روزمره در خانه و محل کار.",
    image: "/images/cat-writing.jpg",
    products: paperProducts,
  },
  "graphic-paper": {
    slug: "graphic-paper",
    title: "کاغذ گرافیکی",
    description: "انتخابی برای چاپ‌های گرافیکی، طراحی و پروژه‌های چاپی.",
    image: "/images/cat-graphic.jpg",
    products: paperProducts,
  },
  "packaging-paper": {
    slug: "packaging-paper",
    title: "کاغذ بسته‌بندی",
    description: "محصولات کاغذی مناسب بسته‌بندی، محافظت و ارائه محصولات.",
    image: "/images/cat-packaging.jpg",
    products: paperProducts,
  },
  "copy-paper": {
    slug: "copy-paper",
    title: "کاغذ فتوکپی",
    description:
      "کاغذهای مناسب پرینتر و دستگاه فتوکپی برای مصارف اداری و روزمره.",
    image: "/images/cat-office.jpg",
    products: paperProducts,
  },
  accessories: {
    slug: "accessories",
    title: "محصولات جانبی",
    description:
      "لوازم جانبی و اقلام مکمل مورد نیاز برای استفاده از محصولات کاغذی.",
    image: "/images/cat-accessories.jpg",
    products: paperProducts,
  },
};
