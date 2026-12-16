import BlogCategoryForm from "@/features/admin/blog-categories/components/BlogCategoryForm";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the blog category creation page.
 */
export default async function NewBlogCategoryPage() {
  await requireAdminPermission("blog.create");

  return <BlogCategoryForm mode="create" />;
}
