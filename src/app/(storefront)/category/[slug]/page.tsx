import type { Metadata } from "next";
import { notFound } from "next/navigation";

import CategoryPageContent from "@/features/categories/components/CategoryPageContent";
import { categoryPages } from "@/features/categories/data/category-data";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = categoryPages[slug];

  if (!category) {
    return { title: "دسته‌بندی پیدا نشد | کاغذفا" };
  }

  return {
    title: `${category.title} | کاغذفا`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = categoryPages[slug];

  if (!category) {
    notFound();
  }

  return <CategoryPageContent category={category} />;
}
