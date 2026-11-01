import type { Metadata } from "next";
import { Suspense } from "react";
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
    return {
      title: "دسته‌بندی پیدا نشد | کاغذفا",
    };
  }

  return {
    title: `${category.title} | کاغذفا`,
    description: category.description,
  };
}

export default function CategoryPage({ params }: CategoryPageProps) {
  return (
    <Suspense fallback={<CategoryPageFallback />}>
      <CategoryPageContentWrapper params={params} />
    </Suspense>
  );
}

async function CategoryPageContentWrapper({ params }: CategoryPageProps) {
  const { slug } = await params;
  const category = categoryPages[slug];

  if (!category) {
    notFound();
  }

  return <CategoryPageContent category={category} />;
}

function CategoryPageFallback() {
  return (
    <main className="mx-auto max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-4 w-40 rounded bg-[#edf4e9]" />

      <div className="mt-8 space-y-4">
        <div className="h-9 w-64 rounded bg-[#edf4e9]" />
        <div className="h-5 max-w-xl rounded bg-[#edf4e9]" />
      </div>

      <div className="mt-8 aspect-[16/5] rounded-3xl bg-[#edf4e9]" />

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="aspect-[4/5] rounded-2xl bg-[#edf4e9]" />
        ))}
      </div>
    </main>
  );
}
