import CategoryForm from "@/features/admin/categories/form/CategoryForm";
import { requireAdminPermission } from "@/lib/auth/permissions";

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
 * Renders the category creation page.
 */
export default async function NewCategoryPage() {
  await requireAdminPermission("categories.read");
  await requireAdminPermission("categories.create");

  return <CategoryForm mediaBaseUrl={getMediaBaseUrl()} />;
}
