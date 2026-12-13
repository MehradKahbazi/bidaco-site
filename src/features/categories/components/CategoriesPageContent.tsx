import { getCategories } from "../api/categories.api";
import { getPublicMediaUrl } from "@/lib/media/media-url";

import CategoriesHero from "./CategoriesHero";
import CategoriesSectionHeading from "./CategoriesSectionHeading";
import CategoryListingCard from "./CategoryListingCard";

/** Fallback image used when a category has no image. */
const CATEGORY_IMAGE_FALLBACK = "/images/cat-copy.jpg";

/**
 * Fetches and displays all active categories.
 *
 * Category image URLs are resolved on the server before being
 * passed to the category listing card.
 *
 * @returns Categories landing page content.
 */
export default async function CategoriesPageContent() {
  let categories;

  try {
    categories = await getCategories();
  } catch {
    return (
      <main dir="rtl" className="min-h-screen bg-[#fffefb]">
        <CategoriesHero />

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <CategoriesSectionHeading count={0} />

          <p className="rounded-2xl border border-dashed border-[#d9ded4] bg-[#f8f8f4] px-5 py-14 text-center text-sm text-[#777970]">
            دریافت دسته‌بندی‌ها با مشکل مواجه شد. لطفاً کمی بعد دوباره تلاش
            کنید.
          </p>
        </section>
      </main>
    );
  }

  const preparedCategories = categories.map((category) => ({
    category,
    imageUrl: category.image?.trim()
      ? getPublicMediaUrl(category.image)
      : CATEGORY_IMAGE_FALLBACK,
  }));

  return (
    <main dir="rtl" className="min-h-screen bg-[#fffefb]">
      <CategoriesHero />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <CategoriesSectionHeading count={categories.length} />

        {preparedCategories.length > 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
            {preparedCategories.map(({ category, imageUrl }) => (
              <CategoryListingCard
                key={category.id}
                category={category}
                imageSource={imageUrl}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-[#d9ded4] bg-[#f8f8f4] px-5 py-14 text-center text-sm text-[#777970]">
            هنوز دسته‌بندی فعالی ثبت نشده است.
          </p>
        )}
      </section>
    </main>
  );
}
