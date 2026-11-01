import type { WishlistProduct } from "../types/wishlist.types";

export const mockWishlist: WishlistProduct[] = [
  {
    id: "paper-a4-80",
    slug: "a4-paper-80gsm",
    title: "کاغذ A4 تحریر ۸۰ گرم",
    image: "/product-a4.jpg",
    price: 285000,
    previousPrice: 320000,
    inStock: true,
  },
  {
    id: "copy-paper",
    slug: "copy-paper",
    title: "کاغذ فتوکپی بسته ۵۰۰ عددی",
    image: "/product-copy.jpg",
    price: 310000,
    inStock: true,
  },
  {
    id: "color-paper",
    slug: "color-paper",
    title: "کاغذ رنگی مناسب چاپ و طراحی",
    image: "/product-color.jpg",
    price: 195000,
    inStock: false,
  },
];
