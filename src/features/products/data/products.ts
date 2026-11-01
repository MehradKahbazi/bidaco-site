export type Product = {
  title: string;
  subtitle: string;
  price: string;
  rating: string;
  image: string;
  slug: string;
};

export const products: Product[] = [
  {
    title: "کاغذ تحریر A4",
    subtitle: "بسته ۵۰۰ برگی",
    price: "۲۵۰,۰۰۰",
    rating: "۴.۸",
    image: "/images/product-copy.jpg",
    slug: "a4-paper",
  },
  {
    title: "کاغذ رنگی A4",
    subtitle: "بسته ۱۰۰ برگی",
    price: "۱۲۰,۰۰۰",
    rating: "۴.۶",
    image: "/images/paper-color.jpg",
    slug: "colored-a4-paper",
  },
  {
    title: "کاغذ اداری A4",
    subtitle: "بسته ۵۰۰ برگی",
    price: "۲۸۰,۰۰۰",
    rating: "۴.۹",
    image: "/images/paper-a4.jpg",
    slug: "office-a4-paper",
  },
  {
    title: "کاغذ کرافت بسته‌بندی",
    subtitle: "بسته ۲۰ برگی",
    price: "۱۶۵,۰۰۰",
    rating: "۴.۷",
    image: "/images/paper-kraft.jpg",
    slug: "kraft-paper",
  },
];
