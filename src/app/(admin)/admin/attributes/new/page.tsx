import AttributeForm from "@/features/admin/attributes/components/AttributeForm";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the attribute creation page.
 */
export default async function NewAttributePage() {
  await requireAdminPermission("attributes.create");

  return <AttributeForm />;
}
