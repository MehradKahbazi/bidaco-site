import BannersTable from "@/features/admin/banners/components/BannersTable";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the administrative banners list.
 */
export default async function BannersPage() {
  await requireAdminPermission("media.read");

  return <BannersTable />;
}
