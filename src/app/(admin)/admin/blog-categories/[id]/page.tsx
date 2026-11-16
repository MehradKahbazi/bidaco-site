import { notFound } from "next/navigation";
import BlogCategoryForm from "@/features/admin/blog-categories/components/BlogCategoryForm";
import { mockBlogCategories } from "@/features/admin/blog-categories/data/blog-categories.mock";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditBlogCategoryPage({ params }: PageProps) {
  const { id } = await params;

  const category = mockBlogCategories.find((item) => item.id === id);

  if (!category) {
    notFound();
  }

  return <BlogCategoryForm mode="edit" initialData={category} />;
}
