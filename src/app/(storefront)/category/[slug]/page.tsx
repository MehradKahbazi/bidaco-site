import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import CategoryPageContent from "@/features/categories/components/CategoryPageContent";
import { getCategoryBySlug } from "@/features/categories/api/categories.api";
import { categoryPages } from "@/features/categories/data/category-data";

/**
 * Props received by the category route.
 */
type CategoryPageProps = {
  /** Dynamic route parameters. */
  params: Promise<{ slug: string }>;
};

/**
 * Generates metadata for a category page using backend category data.
 *
 * @param params - Dynamic category route parameters.
 * @returns SEO metadata for the requested category.
 */
export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "دسته‌بندی پیدا نشد | بیداکو",
    };
  }

  return {
    title: `${category.name} | بیداکو`,
    description: category.description ?? undefined,
  };
}

/**
 * Renders the category route with its loading fallback.
 *
 * @param props - Category route properties.
 * @returns The category page.
 */
export default function CategoryPage(props: CategoryPageProps) {
  return (
    <Suspense fallback={<CategoryPageFallback />}>
      <CategoryPageContentWrapper params={props.params} />
    </Suspense>
  );
}

/**
 * Fetches category details and prepares the existing category page component.
 *
 * @remarks
 * Product data remains mock data until the Product API is implemented.
 *
 * @param params - Dynamic category route parameters.
 * @returns The existing category page content.
 */
async function CategoryPageContentWrapper({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const mockCategory = categoryPages[slug];

  return (
    <CategoryPageContent
      category={{
        slug: category.slug,
        title: category.name,
        description: category.description ?? "",
        image: category.image || mockCategory?.image || "/images/cat-copy.jpg",
        products: mockCategory?.products ?? [],
      }}
    />
  );
}

/**
 * Displays a skeleton while the category page is being rendered.
 *
 * @returns Category page loading skeleton.
 */
function CategoryPageFallback() {
  return (
    <main className="mx-auto max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-4 w-40 rounded bg-[#edf4e9]" />

      <div className="mt-8 space-y-4">
        <div className="h-9 w-64 rounded bg-[#edf4e9]" />
        <div className="h-5 max-w-xl rounded bg-[#edf4e9]" />
      </div>

      <div className="mt-8 aspect-[16/5] rounded-3xl bg-[#edf4e9]" />

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="aspect-[4/5] rounded-2xl bg-[#edf4e9]" />
        ))}
      </div>
    </main>
  );
}
