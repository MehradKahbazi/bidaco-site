import { notFound } from "next/navigation";

import CategoryForm from "@/features/admin/categories/form/CategoryForm";

/**
 * Defines the route parameters for the category edit page.
 */
type EditCategoryPageProps = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Renders the category edit page.
 *
 * The category is loaded by CategoryForm through the authenticated
 * same-origin admin API route.
 *
 * @param props - Dynamic route parameters.
 * @returns Category edit form or the Next.js not-found page for invalid IDs.
 */
export default async function EditCategoryPage({
  params,
}: EditCategoryPageProps) {
  const { id } = await params;
  const categoryId = Number(id);

  if (!Number.isSafeInteger(categoryId) || categoryId < 1) {
    notFound();
  }

  return <CategoryForm categoryId={String(categoryId)} />;
}
