import { notFound } from "next/navigation";

import CategoryPageContent, { CategoryPageProduct } from "./CategoryPageContent";

import { getCategoryBySlug } from "../api/categories.api";
import { getProductsByCategory } from "@/features/products/api/products.api";

import { getPublicMediaUrl } from "@/lib/media/media-url";
import { prepareCategoryProduct } from "../utils/prepare-category-product";

import type { CategoryPageProps } from "../types/category-page.types";

/**
 * Fetches category details and its products from the backend.
 *
 * Product loading errors are isolated from category loading so that
 * the category header can still render when the product API is unavailable.
 *
 * @param props - Category route properties.
 * @returns Category page content with real backend products.
 */
export default async function CategoryPageData({ params }: CategoryPageProps) {
  const { slug } = await params;

  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  let products: CategoryPageProduct[] = [];
  let totalProducts = 0;
  let productsError = false;

  try {
    const result = await getProductsByCategory(slug, {
      page: 1,
      limit: 100,
    });

    products = result.items.map(prepareCategoryProduct);
    totalProducts = result.meta.total;
  } catch {
    productsError = true;
  }

  return (
    <CategoryPageContent
      category={{
        slug: category.slug,
        title: category.name,
        description: category.description ?? "",
        image: category.image
          ? getPublicMediaUrl(category.image)
          : "/images/cat-copy.jpg",
      }}
      products={products}
      totalProducts={totalProducts}
      productsError={productsError}
    />
  );
}
