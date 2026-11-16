import { notFound } from "next/navigation";
import PageForm from "@/features/admin/pages/components/PageForm";
import { mockCmsPages } from "@/features/admin/pages/data/pages.mock";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditCmsPage({ params }: PageProps) {
  const { id } = await params;

  const page = mockCmsPages.find((item) => item.id === id);

  if (!page) {
    notFound();
  }

  return <PageForm mode="edit" initialData={page} />;
}
