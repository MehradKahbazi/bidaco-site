import PagesTable from "@/features/admin/pages/components/PagesTable";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the administrative CMS pages list.
 */
export default async function PagesPage() {
  await requireAdminPermission("pages.read");

  return <PagesTable />;
}
