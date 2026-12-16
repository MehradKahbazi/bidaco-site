import PageForm from "@/features/admin/pages/components/PageForm";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the CMS page creation form.
 */
export default async function NewPage() {
  await requireAdminPermission("pages.create");

  return <PageForm mode="create" />;
}
