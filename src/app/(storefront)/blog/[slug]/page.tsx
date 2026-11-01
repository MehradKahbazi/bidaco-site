import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Clock3, BookOpen } from "lucide-react";

import ShareArticleButton from "@/features/blog/ShareArticleButton";

const articles = [
  {
    slug: "choosing-the-right-paper",
    title: "چطور کاغذ مناسب برای نیاز خود را انتخاب کنیم؟",
    category: "راهنمای خرید",
    date: "۱۴۰۵/۰۷/۲۰",
    readTime: "۵ دقیقه",
    image: "/blog/paper-color.jpg",
    excerpt:
      "آشنایی با انواع کاغذ و ویژگی‌های هرکدام به شما کمک می‌کند انتخاب دقیق‌تر و به‌صرفه‌تری داشته باشید.",
    content: [
      {
        heading: "چرا انتخاب نوع کاغذ اهمیت دارد؟",
        paragraphs: [
          "کاغذها از نظر جنس، ضخامت، بافت و میزان جذب جوهر با یکدیگر تفاوت دارند. انتخاب درست کاغذ می‌تواند روی کیفیت نهایی چاپ، نوشتن یا اجرای پروژه‌های هنری تأثیر زیادی داشته باشد.",
          "به همین دلیل بهتر است قبل از خرید، کاربرد موردنظر خود را مشخص کنید و سپس سراغ انتخاب محصول بروید.",
        ],
      },
      {
        heading: "به چه ویژگی‌هایی توجه کنیم؟",
        paragraphs: [
          "گرماژ، رنگ، میزان صافی سطح و نوع بافت از مهم‌ترین ویژگی‌هایی هستند که هنگام انتخاب کاغذ باید در نظر بگیرید.",
          "برای مثال، کاغذهای سبک‌تر معمولاً برای استفاده روزمره و نوشتن مناسب‌اند، در حالی که کاغذهای ضخیم‌تر در برخی کارهای چاپی و هنری کاربرد بیشتری دارند.",
        ],
      },
      {
        heading: "انتخاب کاغذ بر اساس کاربرد",
        paragraphs: [
          "اگر برای چاپ اسناد و استفاده روزمره خرید می‌کنید، کاغذ تحریر می‌تواند انتخاب مناسبی باشد. برای چاپ تصاویر و طرح‌های رنگی، بسته به نوع چاپگر، ممکن است کاغذهای مخصوص چاپ نتیجه بهتری ارائه دهند.",
          "در پروژه‌های هنری نیز بهتر است نوع کاغذ را با توجه به ابزار و تکنیک مورد استفاده انتخاب کنید.",
        ],
      },
      {
        heading: "جمع‌بندی",
        paragraphs: [
          "برای یک خرید مناسب، ابتدا کاربرد خود را مشخص کنید، سپس ویژگی‌های فنی محصول را بررسی کنید. انتخاب آگاهانه باعث می‌شود محصولی متناسب با نیازتان تهیه کنید.",
        ],
      },
    ],
  },
];

type Props = {
  params: Promise<{ slug: string }>;
};

export default function BlogArticlePage({ params }: Props) {
  return (
    <Suspense fallback={<ArticleFallback />}>
      <BlogArticleContent params={params} />
    </Suspense>
  );
}

async function BlogArticleContent({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) notFound();

  return (
    <main className="min-h-screen bg-[#fffefb]">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 lg:px-8">
        <nav className="flex flex-wrap items-center gap-2 text-xs text-gray-400">
          <Link href="/" className="transition hover:text-[#123f35]">
            خانه
          </Link>
          <span>/</span>
          <Link href="/blog" className="transition hover:text-[#123f35]">
            مجله بیداکو
          </Link>
          <span>/</span>
          <span className="line-clamp-1 text-[#123f35]">{article.title}</span>
        </nav>
      </div>

      {/* Article Header */}
      <header className="mx-auto max-w-4xl px-4 pb-8 pt-10 text-center sm:px-6 sm:pt-14">
        <span className="inline-flex rounded-full bg-[#edf4e9] px-4 py-2 text-xs font-semibold text-[#456b50]">
          {article.category}
        </span>

        <h1 className="mt-6 text-2xl font-black leading-[1.8] text-[#123f35] sm:text-3xl lg:text-4xl">
          {article.title}
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-500 sm:text-base">
          {article.excerpt}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-5 text-xs text-gray-400">
          <span className="flex items-center gap-2">
            <CalendarDays size={16} />
            {article.date}
          </span>

          <span className="flex items-center gap-2">
            <Clock3 size={16} />
            {article.readTime} مطالعه
          </span>
        </div>
      </header>

      {/* Cover Image */}
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative aspect-[16/9] overflow-hidden rounded-3xl bg-[#edf4e9]">
          <Image
            src={article.image}
            alt={article.title}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
        </div>
      </div>

      {/* Article Content */}
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[minmax(0,1fr)_280px] lg:px-8 lg:py-16">
        <article className="min-w-0">
          <div className="space-y-10">
            {article.content.map((section, index) => (
              <section key={index}>
                <h2 className="mb-4 text-xl font-bold text-[#123f35]">
                  {section.heading}
                </h2>

                <div className="space-y-4">
                  {section.paragraphs.map((paragraph, paragraphIndex) => (
                    <p
                      key={paragraphIndex}
                      className="text-sm leading-9 text-gray-600 sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Article Footer */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#eae9e3] pt-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#123f35] hover:text-[#78936e]"
            >
              <ArrowRight size={17} />
              بازگشت به مجله
            </Link>

            <ShareArticleButton title={article.title} />
          </div>
        </article>

        {/* Sidebar */}
        <aside className="space-y-5">
          <div className="rounded-2xl border border-[#eae9e3] bg-white p-6">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
                <BookOpen size={21} />
              </div>

              <h3 className="font-bold text-[#123f35]">مجله بیداکو</h3>
            </div>

            <p className="mt-4 text-sm leading-8 text-gray-500">
              در مجله بیداکو، مطالب آموزشی و راهنماهای کاربردی دنیای کاغذ را
              دنبال کنید.
            </p>

            <Link
              href="/blog"
              className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5144]"
            >
              مشاهده همه مقالات
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="rounded-2xl bg-[#edf4e9] p-6">
            <h3 className="font-bold text-[#123f35]">
              دنبال محصول موردنظرت هستی؟
            </h3>

            <p className="mt-3 text-sm leading-7 text-gray-600">
              دسته‌بندی محصولات بیداکو را ببین و محصول مناسب خودت را پیدا کن.
            </p>

            <Link
              href="/categories"
              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#123f35]"
            >
              مشاهده دسته‌بندی‌ها
              <ArrowRight size={16} />
            </Link>
          </div>
        </aside>
      </div>
    </main>
  );
}

function ArticleFallback() {
  return (
    <main className="min-h-screen animate-pulse bg-[#fffefb]">
      <div className="mx-auto max-w-7xl px-4 pt-7 sm:px-6 lg:px-8">
        <div className="h-4 w-48 rounded bg-[#edf4e9]" />
      </div>

      <div className="mx-auto max-w-4xl px-4 pb-8 pt-10 text-center sm:px-6 sm:pt-14">
        <div className="mx-auto h-8 w-28 rounded-full bg-[#edf4e9]" />
        <div className="mx-auto mt-6 h-10 max-w-2xl rounded bg-[#edf4e9]" />
        <div className="mx-auto mt-4 h-5 max-w-xl rounded bg-[#edf4e9]" />
        <div className="mx-auto mt-7 h-4 w-40 rounded bg-[#edf4e9]" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="aspect-[16/9] rounded-3xl bg-[#edf4e9]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="h-64 rounded-2xl bg-[#edf4e9]" />
      </div>
    </main>
  );
}
