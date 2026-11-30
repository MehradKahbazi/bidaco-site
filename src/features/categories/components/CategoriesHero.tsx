import { LayoutGrid } from "lucide-react";

/**
 * Displays the introductory hero section of the categories landing page.
 *
 * @returns Categories hero section.
 */
export default function CategoriesHero() {
  return (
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
  );
}
