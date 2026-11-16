import type { AdminPost, BlogCategory } from "../types/blog.types";

export const mockBlogCategories: BlogCategory[] = [
  {
    id: "BC-1001",
    title: "راهنمای خرید",
    slug: "buying-guides",
  },
  {
    id: "BC-1002",
    title: "آموزش و کاربرد",
    slug: "tutorials",
  },
  {
    id: "BC-1003",
    title: "دنیای کاغذ",
    slug: "paper-world",
  },
  {
    id: "BC-1004",
    title: "اخبار و مطالب",
    slug: "news",
  },
];

export const mockPosts: AdminPost[] = [
  {
    id: "POST-1001",
    title: "راهنمای انتخاب کاغذ مناسب برای چاپ",
    slug: "choosing-paper-for-printing",
    excerpt:
      "با انواع کاغذهای مناسب چاپ آشنا شوید و بر اساس نوع پروژه بهترین انتخاب را داشته باشید.",
    content:
      "انتخاب کاغذ مناسب یکی از مهم‌ترین مراحل آماده‌سازی یک پروژه چاپی است.\n\nدر این راهنما با انواع کاغذ و کاربردهای آن‌ها آشنا می‌شویم.",
    coverImage: "/blog/paper-printing-guide.jpg",
    categoryId: "BC-1001",
    categoryTitle: "راهنمای خرید",
    author: "مدیر محتوا",
    status: "published",
    views: 1240,
    createdAt: "2026-10-10",
    publishedAt: "2026-10-12",
    updatedAt: "2026-10-12",
  },
  {
    id: "POST-1002",
    title: "تفاوت کاغذ گلاسه و تحریر چیست؟",
    slug: "glossy-vs-writing-paper",
    excerpt:
      "بررسی تفاوت‌های کاغذ گلاسه و تحریر از نظر ظاهر، کیفیت چاپ و کاربرد.",
    content:
      "کاغذ گلاسه و تحریر دو نوع پرکاربرد کاغذ هستند که هر کدام ویژگی‌های خاص خود را دارند.",
    coverImage: "/blog/glossy-vs-writing.jpg",
    categoryId: "BC-1003",
    categoryTitle: "دنیای کاغذ",
    author: "تیم بیداکو",
    status: "published",
    views: 860,
    createdAt: "2026-10-18",
    publishedAt: "2026-10-20",
    updatedAt: "2026-10-20",
  },
  {
    id: "POST-1003",
    title: "چطور یک دفتر برنامه‌ریزی بسازیم؟",
    slug: "how-to-create-planner",
    excerpt:
      "با چند ابزار ساده می‌توانید دفتر برنامه‌ریزی شخصی خودتان را طراحی کنید.",
    content:
      "برای ساخت یک دفتر برنامه‌ریزی کاربردی، ابتدا باید نیازهای روزانه خود را مشخص کنید.",
    coverImage: "/blog/planner-guide.jpg",
    categoryId: "BC-1002",
    categoryTitle: "آموزش و کاربرد",
    author: "مدیر محتوا",
    status: "draft",
    views: 0,
    createdAt: "2026-11-02",
    updatedAt: "2026-11-05",
  },
  {
    id: "POST-1004",
    title: "معرفی انواع کاغذهای بسته‌بندی",
    slug: "packaging-paper-types",
    excerpt:
      "آشنایی با انواع کاغذهای بسته‌بندی و کاربرد هرکدام در صنایع مختلف.",
    content:
      "کاغذهای بسته‌بندی در مدل‌ها و گرماژهای مختلف تولید می‌شوند و هر کدام کاربرد متفاوتی دارند.",
    coverImage: "/blog/packaging-paper.jpg",
    categoryId: "BC-1001",
    categoryTitle: "راهنمای خرید",
    author: "تیم بیداکو",
    status: "scheduled",
    views: 0,
    createdAt: "2026-11-05",
    publishedAt: "2026-11-20",
    updatedAt: "2026-11-05",
  },
  {
    id: "POST-1005",
    title: "نکاتی برای نگهداری بهتر از کاغذ",
    slug: "paper-storage-tips",
    excerpt: "چند نکته ساده برای جلوگیری از رطوبت، تغییر شکل و آسیب دیدن کاغذ.",
    content: "شرایط نگهداری کاغذ تأثیر زیادی بر کیفیت و طول عمر آن دارد.",
    coverImage: "/blog/paper-storage.jpg",
    categoryId: "BC-1003",
    categoryTitle: "دنیای کاغذ",
    author: "مدیر محتوا",
    status: "published",
    views: 540,
    createdAt: "2026-09-15",
    publishedAt: "2026-09-18",
    updatedAt: "2026-09-18",
  },
];
