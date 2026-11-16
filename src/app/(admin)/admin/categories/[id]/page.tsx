import { notFound } from "next/navigation";

import CategoryForm from "@/features/admin/categories/components/CategoryForm";
import { mockAdminCategories } from "@/features/admin/categories/data/categories.mock";

type EditCategoryPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditCategoryPage({
  params,
}: EditCategoryPageProps) {
  const { id } = await params;

  const category = mockAdminCategories.find((item) => item.id === id);

  if (!category) {
    notFound();
  }

  return <CategoryForm initialCategory={category} />;
}
