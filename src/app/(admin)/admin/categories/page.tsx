import CategoriesTable from "@/features/admin/categories/components/CategoriesTable";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the administrative categories list.
 */
export default async function AdminCategoriesPage() {
  await requireAdminPermission("categories.read");

  return <CategoriesTable />;
}
