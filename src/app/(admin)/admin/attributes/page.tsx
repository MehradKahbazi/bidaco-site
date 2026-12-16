import AttributesTable from "@/features/admin/attributes/components/AttributesTable";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the administrative attributes list.
 */
export default async function AdminAttributesPage() {
  await requireAdminPermission("attributes.read");

  return <AttributesTable />;
}
