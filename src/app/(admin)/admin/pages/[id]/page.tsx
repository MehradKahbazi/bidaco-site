import { notFound } from "next/navigation";

import PageForm from "@/features/admin/pages/components/PageForm";
import { mockCmsPages } from "@/features/admin/pages/data/pages.mock";
import { requireAdminPermission } from "@/lib/auth/permissions";

type PageProps = {
  params: Promise<{ id: string }>;
};

/**
 * Renders the CMS page editing form.
 *
 * @param props - Dynamic route parameters.
 * @returns CMS page editing form.
 */
export default async function EditCmsPage({ params }: PageProps) {
  await requireAdminPermission("pages.update");

  const { id } = await params;

  const page = mockCmsPages.find((item) => item.id === id);

  if (!page) {
    notFound();
  }

  return <PageForm mode="edit" initialData={page} />;
}
