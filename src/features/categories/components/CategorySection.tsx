import SectionHeading from "@/features/shared/components/SectionHeading";
import { categories } from "../data/categories";
import CategoryCard from "./CategoryCard";

export default function CategorySection() {
  return (
    <section id="categories" className="pt-7">
      <SectionHeading
        title="دسته‌بندی محصولات"
        description="انتخاب آسان بر اساس نیاز شما"
      />

      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-5">
        {categories.map((category) => (
          <CategoryCard key={category.title} category={category} />
        ))}
      </div>
    </section>
  );
}
