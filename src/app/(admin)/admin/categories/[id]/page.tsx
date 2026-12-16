import { notFound } from "next/navigation";

import CategoryForm from "@/features/admin/categories/form/CategoryForm";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Defines the route parameters for the category edit page.
 */
type EditCategoryPageProps = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Resolves the public static media directory from the backend URL.
 *
 * @returns Public static media base URL.
 */
function getMediaBaseUrl(): string {
  const apiBaseUrl = process.env.API_BASE_URL;

  if (!apiBaseUrl) {
    return "";
  }

  return new URL("/static/", new URL(apiBaseUrl).origin).toString();
}

/**
 * Renders the category edit page.
 *
 * @param props - Dynamic route parameters.
 * @returns Category edit form or the not-found page for invalid IDs.
 */
export default async function EditCategoryPage({
  params,
}: EditCategoryPageProps) {
  await requireAdminPermission("categories.read");
  await requireAdminPermission("categories.update");

  const { id } = await params;
  const categoryId = Number(id);

  if (!Number.isSafeInteger(categoryId) || categoryId < 1) {
    notFound();
  }

  return (
    <CategoryForm
      categoryId={String(categoryId)}
      mediaBaseUrl={getMediaBaseUrl()}
    />
  );
}
