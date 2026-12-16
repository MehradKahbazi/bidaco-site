import { notFound } from "next/navigation";

import BlogCategoryForm from "@/features/admin/blog-categories/components/BlogCategoryForm";
import { mockBlogCategories } from "@/features/admin/blog-categories/data/blog-categories.mock";
import { requireAdminPermission } from "@/lib/auth/permissions";

type PageProps = {
  params: Promise<{ id: string }>;
};

/**
 * Renders the blog category editing page.
 *
 * @param props - Dynamic route parameters.
 * @returns Blog category editing form.
 */
export default async function EditBlogCategoryPage({ params }: PageProps) {
  await requireAdminPermission("blog.update");

  const { id } = await params;

  const category = mockBlogCategories.find((item) => item.id === id);

  if (!category) {
    notFound();
  }

  return <BlogCategoryForm mode="edit" initialData={category} />;
}
