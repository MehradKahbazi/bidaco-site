import { notFound } from "next/navigation";

import AttributeForm from "@/features/admin/attributes/components/AttributeForm";
import { mockAdminAttributes } from "@/features/admin/attributes/data/attributes.mock";

type EditAttributePageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditAttributePage({
  params,
}: EditAttributePageProps) {
  const { id } = await params;

  const attribute = mockAdminAttributes.find((item) => item.id === id);

  if (!attribute) {
    notFound();
  }

  return <AttributeForm initialAttribute={attribute} />;
}
