import BlogCategoriesTable from "@/features/admin/blog-categories/components/BlogCategoriesTable";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the administrative blog categories list.
 */
export default async function BlogCategoriesPage() {
  await requireAdminPermission("blog.read");

  return <BlogCategoriesTable />;
}
