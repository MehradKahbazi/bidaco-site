import type { Metadata } from "next";
import { Suspense } from "react";

import CategoryPageData from "@/features/categories/components/CategoryPageData";
import CategoryPageFallback from "@/features/categories/components/CategoryPageFallback";

import { getCategoryBySlug } from "@/features/categories/api/categories.api";

import type { CategoryPageProps } from "@/features/categories/types/category-page.types";

/**
 * Generates SEO metadata using the active category returned by the API.
 *
 * @param props - Dynamic category route parameters.
 * @returns Metadata for the requested category.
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
 * Renders the category detail route with a loading boundary.
 *
 * @param props - Next.js category route properties.
 * @returns Category detail page.
 */
export default function CategoryPage(props: CategoryPageProps) {
  return (
    <Suspense fallback={<CategoryPageFallback />}>
      <CategoryPageData
        params={props.params}
        searchParams={props.searchParams}
      />
    </Suspense>
  );
}
