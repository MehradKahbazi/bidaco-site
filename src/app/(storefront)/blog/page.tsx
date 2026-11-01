"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Search,
  BookOpen,
} from "lucide-react";

const categories = [
  "همه مقالات",
  "راهنمای خرید",
  "آموزش و یادگیری",
  "دنیای کاغذ",
  "ایده و خلاقیت",
];

const articles = [
  {
    id: 1,
    slug: "choosing-the-right-paper",
    title: "چطور کاغذ مناسب برای نیاز خود را انتخاب کنیم؟",
    excerpt:
      "آشنایی با انواع کاغذ و ویژگی‌های هرکدام به شما کمک می‌کند انتخاب دقیق‌تر و به‌صرفه‌تری داشته باشید.",
    category: "راهنمای خرید",
    date: "۱۴۰۵/۰۷/۲۰",
    readTime: "۵ دقیقه",
    image: "/blog/paper-color.jpg",
    featured: true,
  },
  {
    id: 2,
    slug: "paper-types-and-uses",
    title: "آشنایی با انواع کاغذ و کاربردهای آن‌ها",
    excerpt:
      "از کاغذ تحریر تا گلاسه؛ با کاربردها و تفاوت‌های انواع کاغذ بیشتر آشنا شوید.",
    category: "دنیای کاغذ",
    date: "۱۴۰۵/۰۷/۱۵",
    readTime: "۴ دقیقه",
    image: "/blog/product-copy.jpg",
  },
  {
    id: 3,
    slug: "creative-paper-projects",
    title: "۵ ایده خلاقانه برای استفاده از کاغذ رنگی",
    excerpt:
      "با چند ابزار ساده و کمی خلاقیت، می‌توانید پروژه‌های جذاب و کاربردی بسازید.",
    category: "ایده و خلاقیت",
    date: "۱۴۰۵/۰۷/۱۰",
    readTime: "۶ دقیقه",
    image: "/blog/paper-kraft.jpg",
  },
  {
    id: 4,
    slug: "paper-weight-guide",
    title: "گرماژ کاغذ چیست و چه اهمیتی دارد؟",
    excerpt:
      "در این راهنما با مفهوم گرماژ و تأثیر آن بر کیفیت و کاربرد کاغذ آشنا می‌شوید.",
    category: "آموزش و یادگیری",
    date: "۱۴۰۵/۰۷/۰۵",
    readTime: "۳ دقیقه",
    image: "/blog/bulk-paper.jpg",
  },
  {
    id: 5,
    slug: "buying-paper-online",
    title: "راهنمای خرید اینترنتی کاغذ؛ به چه نکاتی توجه کنیم؟",
    excerpt:
      "قبل از خرید آنلاین کاغذ، این نکات ساده را بررسی کنید تا انتخاب مطمئن‌تری داشته باشید.",
    category: "راهنمای خرید",
    date: "۱۴۰۵/۰۶/۲۸",
    readTime: "۵ دقیقه",
    image: "/blog/paper-kraft1.jpg",
  },
  {
    id: 6,
    slug: "paper-storage-tips",
    title: "چطور از کاغذها به‌درستی نگهداری کنیم؟",
    excerpt:
      "رطوبت، نور و شرایط نگهداری می‌توانند روی کیفیت کاغذ تأثیر بگذارند.",
    category: "آموزش و یادگیری",
    date: "۱۴۰۵/۰۶/۲۰",
    readTime: "۴ دقیقه",
    image: "/blog/bulk-paper.jpg",
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("همه مقالات");
  const [search, setSearch] = useState("");

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "همه مقالات" || article.category === activeCategory;

      const query = search.trim();
      const matchesSearch =
        article.title.includes(query) || article.excerpt.includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const featuredArticle = articles.find((article) => article.featured);

  return (
    <main className="min-h-screen bg-[#fffefb]">
      {/* Hero */}
      <section className="bg-[#edf4e9]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#123f35]">
              <BookOpen size={17} />
              مجله بیداکو
            </span>

            <h1 className="mt-5 text-3xl font-black text-[#123f35] sm:text-4xl">
              دنیای کاغذ و خلاقیت
            </h1>

            <p className="mt-4 text-sm leading-8 text-gray-600 sm:text-base">
              مطالب آموزشی، راهنمای خرید و ایده‌های تازه برای تجربه بهتر دنیای
              کاغذ.
            </p>

            <div className="relative mx-auto mt-8 max-w-xl">
              <Search
                size={19}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="جستجو در مقالات..."
                className="h-14 w-full rounded-2xl border border-[#e5e9e1] bg-white pr-12 pl-4 text-sm outline-none transition focus:border-[#78936e] focus:ring-4 focus:ring-[#78936e]/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && activeCategory === "همه مقالات" && !search && (
        <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
          <Link
            href={`/blog/${featuredArticle.slug}`}
            className="group grid overflow-hidden rounded-3xl border border-[#eae9e3] bg-white md:grid-cols-2"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#edf4e9] md:aspect-auto md:min-h-[340px]">
              <Image
                src={featuredArticle.image}
                alt={featuredArticle.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute right-5 top-5 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#123f35]">
                مقاله منتخب
              </span>
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
              <span className="text-sm font-semibold text-[#78936e]">
                {featuredArticle.category}
              </span>

              <h2 className="mt-4 text-xl font-black leading-9 text-[#123f35] sm:text-2xl">
                {featuredArticle.title}
              </h2>

              <p className="mt-4 text-sm leading-8 text-gray-500">
                {featuredArticle.excerpt}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-5 text-xs text-gray-400">
                <span className="flex items-center gap-2">
                  <CalendarDays size={15} />
                  {featuredArticle.date}
                </span>
                <span className="flex items-center gap-2">
                  <Clock3 size={15} />
                  {featuredArticle.readTime} مطالعه
                </span>
              </div>

              <span className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#123f35]">
                مطالعه مقاله
                <ArrowLeft
                  size={17}
                  className="transition-transform group-hover:-translate-x-1"
                />
              </span>
            </div>
          </Link>
        </section>
      )}

      {/* Articles */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-7">
          <h2 className="text-xl font-black text-[#123f35]">آخرین مقالات</h2>
          <p className="mt-2 text-sm text-gray-500">
            مطالبی برای یادگیری، انتخاب بهتر و الهام گرفتن
          </p>
        </div>

        {/* Categories */}
        <div className="mb-8 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`shrink-0 rounded-full px-5 py-3 text-sm font-medium transition ${
                activeCategory === category
                  ? "bg-[#123f35] text-white"
                  : "bg-[#f4f5f0] text-gray-600 hover:bg-[#edf4e9]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredArticles.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredArticles.map((article) => (
              <Link
                key={article.id}
                href={`/blog/${article.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#eae9e3] bg-white transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#123f35]/5"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-[#edf4e9]">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="p-5">
                  <span className="text-xs font-semibold text-[#78936e]">
                    {article.category}
                  </span>

                  <h3 className="mt-3 line-clamp-2 min-h-14 text-base font-bold leading-7 text-[#123f35]">
                    {article.title}
                  </h3>

                  <p className="mt-3 line-clamp-2 text-sm leading-7 text-gray-500">
                    {article.excerpt}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#f0f0eb] pt-4 text-xs text-gray-400">
                    <span className="flex items-center gap-1.5">
                      <CalendarDays size={14} />
                      {article.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock3 size={14} />
                      {article.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#d9dfd4] py-16 text-center">
            <Search size={30} className="mx-auto text-gray-300" />
            <p className="mt-4 font-semibold text-gray-600">
              مقاله‌ای پیدا نشد
            </p>
            <p className="mt-2 text-sm text-gray-400">
              عبارت جستجو یا دسته‌بندی را تغییر دهید.
            </p>
            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("همه مقالات");
              }}
              className="mt-4 text-sm font-semibold text-[#456b50]"
            >
              نمایش همه مقالات
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
