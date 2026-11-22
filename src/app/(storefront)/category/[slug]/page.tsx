import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import CategoryPageContent from "@/features/categories/components/CategoryPageContent";

import { getCategoryBySlug } from "@/features/categories/api/categories.api";
import { getProductsByCategory } from "@/features/products/api/products.api";

import type { StorefrontProduct } from "@/features/products/types/product.types";

/**
 * Props received by the dynamic category route.
 */
type CategoryPageProps = {
  /** Dynamic category route parameters. */
  params: Promise<{ slug: string }>;
};

/**
 * Generates SEO metadata using the active category returned by the API.
 *
 * @param params - Dynamic category route parameters.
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
 * Renders a category page with a loading fallback.
 *
 * @param props - Category page properties.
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
 * Resolves a backend media path into its public static URL.
 *
 * Backend media records store relative paths such as `media/example.webp`.
 * The NestJS application exposes those files through `/static/`.
 *
 * @param path - Relative or absolute media path.
 * @returns Publicly accessible image URL.
 */
function getPublicMediaUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const apiBaseUrl = process.env.API_BASE_URL;

  if (!apiBaseUrl) {
    throw new Error("API_BASE_URL is not configured");
  }

  const normalizedPath = path.replace(/^\/+/, "");

  const staticPath = normalizedPath.startsWith("static/")
    ? `/${normalizedPath}`
    : `/static/${normalizedPath}`;

  return new URL(staticPath, apiBaseUrl).toString();
}

/**
 * Resolves product image paths before passing products to client components.
 *
 * @param product - Product returned by the public API.
 * @returns Product with a resolved primary image URL.
 */
function prepareProduct(product: StorefrontProduct) {
  return {
    ...product,
    imageUrl: product.image ? getPublicMediaUrl(product.image.path) : null,
  };
}

/**
 * Fetches category details and its products from the backend.
 *
 * Product loading errors are isolated from category loading so that
 * the category header can still render when the product API is unavailable.
 *
 * @param props - Category route properties.
 * @returns Category content with real backend products.
 */
async function CategoryPageContentWrapper({ params }: CategoryPageProps) {
  const { slug } = await params;

  const category = await getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  let products: ReturnType<typeof prepareProduct>[] = [];
  let totalProducts = 0;
  let productsError = false;

  try {
    const result = await getProductsByCategory(slug, {
      page: 1,
      limit: 100,
    });

    products = result.items.map(prepareProduct);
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
        image: category.image || "/images/cat-copy.jpg",
      }}
      products={products}
      totalProducts={totalProducts}
      productsError={productsError}
    />
  );
}

/**
 * Displays a skeleton while category information and products are loading.
 *
 * @returns Category page loading skeleton.
 */
function CategoryPageFallback() {
  return (
    <main
      dir="rtl"
      className="mx-auto max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="h-4 w-40 rounded bg-[#edf4e9]" />

      <div className="mt-8 space-y-4">
        <div className="h-9 w-64 rounded bg-[#edf4e9]" />
        <div className="h-5 max-w-xl rounded bg-[#edf4e9]" />
      </div>

      <div className="mt-8 aspect-[16/5] rounded-3xl bg-[#edf4e9]" />

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="aspect-[3/4] rounded-2xl bg-[#edf4e9]" />
        ))}
      </div>
    </main>
  );
}
