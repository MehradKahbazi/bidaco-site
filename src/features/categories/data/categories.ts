export type Category = {
  title: string;
  image: string;
  slug: string;
};

export const categories: Category[] = [
  {
    title: "کاغذ اداری",
    image: "/images/cat-copy.jpg",
    slug: "office-paper",
  },
  {
    title: "کاغذ تحریر",
    image: "/images/cat-writing.jpg",
    slug: "writing-paper",
  },
  {
    title: "کاغذ گرافیکی",
    image: "/images/cat-graphic.jpg",
    slug: "graphic-paper",
  },
  {
    title: "کاغذ بسته‌بندی",
    image: "/images/cat-packaging.jpg",
    slug: "packaging-paper",
  },
  {
    title: "کاغذ فتوکپی",
    image: "/images/cat-office.jpg",
    slug: "copy-paper",
  },
  {
    title: "محصولات جانبی",
    image: "/images/cat-accessories.jpg",
    slug: "accessories",
  },
];
