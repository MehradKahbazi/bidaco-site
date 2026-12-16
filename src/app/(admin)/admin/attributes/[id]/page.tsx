import { notFound, redirect } from "next/navigation";

import AttributeForm from "@/features/admin/attributes/components/AttributeForm";
import { requireAdminAccess } from "@/lib/auth/server";
import { UserRole } from "@/features/account/types/auth-api.types";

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
  const { user, permissions } = await requireAdminAccess();

  if (user.role !== UserRole.ADMIN) {
    const canRead = permissions.includes("attributes.read");
    const canUpdate = permissions.includes("attributes.update");

    if (!canRead || !canUpdate) {
      redirect("/");
    }
  }

  const { id } = await params;
  const attributeId = Number(id);

  if (!Number.isInteger(attributeId) || attributeId <= 0) {
    notFound();
  }

  return <AttributeForm attributeId={attributeId} />;
}
