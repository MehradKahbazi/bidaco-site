import { notFound } from "next/navigation";

import AttributeForm from "@/features/admin/attributes/components/AttributeForm";

type EditAttributePageProps = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Renders the attribute editing page.
 *
 * @param props - Dynamic route parameters.
 * @returns The attribute editing form.
 */
export default async function EditAttributePage({
  params,
}: EditAttributePageProps) {
  const { id } = await params;
  const attributeId = Number(id);

  if (!Number.isInteger(attributeId) || attributeId <= 0) {
    notFound();
  }

  return <AttributeForm attributeId={attributeId} />;
}
