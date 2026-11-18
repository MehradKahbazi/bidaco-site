import SectionHeading from "@/features/shared/components/SectionHeading";

import { getCategories } from "../api/categories.api";
import CategoryCard from "./CategoryCard";

/**
 * Displays active categories returned by the storefront API.
 *
 * @returns The category section for the storefront home page.
 */
export default async function CategorySection() {
  let categories;

  try {
    categories = await getCategories();
  } catch {
    return (
      <section id="categories" className="pt-7">
        <SectionHeading
          title="دسته‌بندی محصولات"
          description="انتخاب آسان بر اساس نیاز شما"
        />

        <p className="rounded-xl bg-[#f8f8f4] px-4 py-6 text-center text-sm text-[#777970]">
          دریافت دسته‌بندی‌ها با مشکل مواجه شد.
        </p>
      </section>
    );
  }

  return (
    <section id="categories" className="pt-7">
      <SectionHeading
        title="دسته‌بندی محصولات"
        description="انتخاب آسان بر اساس نیاز شما"
      />

      {categories.length > 0 ? (
        <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-5">
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      ) : (
        <p className="rounded-xl bg-[#f8f8f4] px-4 py-6 text-center text-sm text-[#777970]">
          هنوز دسته‌بندی فعالی ثبت نشده است.
        </p>
      )}
    </section>
  );
}
