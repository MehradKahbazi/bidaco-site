import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, LayoutGrid } from "lucide-react";

const categories = [
  {
    id: 1,
    slug: "writing-paper",
    title: "کاغذ تحریر",
    description: "انواع کاغذ مناسب نوشتن، چاپ و استفاده روزمره",
    image: "/categories/writing-paper.jpg",
    productCount: 24,
  },
  {
    id: 2,
    slug: "colored-paper",
    title: "کاغذ رنگی",
    description: "رنگ‌های متنوع برای کارهای هنری و خلاقانه",
    image: "/categories/colored-paper.jpg",
    productCount: 18,
  },
  {
    id: 3,
    slug: "cardboard",
    title: "مقوا",
    description: "انواع مقوای ساده و رنگی در گرماژهای مختلف",
    image: "/categories/cardboard.jpg",
    productCount: 15,
  },
  {
    id: 4,
    slug: "photo-paper",
    title: "کاغذ عکس",
    description: "کاغذهای مخصوص چاپ تصاویر با کیفیت بالا",
    image: "/categories/photo-paper.jpg",
    productCount: 12,
  },
  {
    id: 5,
    slug: "office-supplies",
    title: "لوازم اداری",
    description: "لوازم کاربردی برای محیط کار و تحصیل",
    image: "/categories/office-supplies.jpg",
    productCount: 32,
  },
  {
    id: 6,
    slug: "art-supplies",
    title: "لوازم هنری",
    description: "ابزار و ملزومات موردنیاز برای خلق آثار هنری",
    image: "/categories/art-supplies.jpg",
    productCount: 21,
  },
  {
    id: 7,
    slug: "notebooks",
    title: "دفتر و دفترچه",
    description: "انواع دفتر برای یادداشت‌برداری و برنامه‌ریزی",
    image: "/categories/notebooks.jpg",
    productCount: 16,
  },
  {
    id: 8,
    slug: "printing-supplies",
    title: "ملزومات چاپ",
    description: "محصولات کاربردی برای چاپ و امور مرتبط",
    image: "/categories/printing-supplies.jpg",
    productCount: 14,
  },
];

export default function CategoriesPage() {
  return (
    <main className="min-h-screen bg-[#fffefb]">
      {/* Hero */}
      <section className="bg-[#edf4e9]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-[#123f35]">
              <LayoutGrid size={17} />
              دسته‌بندی محصولات
            </span>

            <h1 className="mt-5 text-3xl font-black leading-relaxed text-[#123f35] sm:text-4xl">
              از کجا شروع کنیم؟
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-8 text-gray-600 sm:text-base">
              دسته‌بندی موردنظرت را انتخاب کن و محصولات مرتبط را در بیداکو ببین.
            </p>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-xl font-black text-[#123f35]">
              همه دسته‌بندی‌ها
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              دسته‌بندی مناسب محصولات موردنظرت را پیدا کن.
            </p>
          </div>

          <span className="hidden rounded-full bg-[#f4f5f0] px-4 py-2 text-xs font-medium text-gray-500 sm:inline-flex">
            {categories.length} دسته‌بندی
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories/${category.slug}`}
              className="group overflow-hidden rounded-2xl border border-[#eae9e3] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#cbd9c7] hover:shadow-lg hover:shadow-[#123f35]/5"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#edf4e9]">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-3.5 sm:p-5">
                <h3 className="font-bold text-[#123f35] transition group-hover:text-[#78936e] sm:text-base">
                  {category.title}
                </h3>

                <p className="mt-2 hidden text-xs leading-6 text-gray-500 sm:line-clamp-2 sm:block">
                  {category.description}
                </p>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#f0f0eb] pt-3">
                  <span className="text-[11px] text-gray-400 sm:text-xs">
                    {category.productCount} محصول
                  </span>

                  <span className="flex size-7 items-center justify-center rounded-full bg-[#edf4e9] text-[#123f35] transition group-hover:bg-[#123f35] group-hover:text-white">
                    <ArrowLeft size={15} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
