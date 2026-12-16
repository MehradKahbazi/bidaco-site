import MenusManager from "@/features/admin/menus/components/MenusManager";
import { requireAdmin } from "@/lib/auth/server";

/**
 * Renders the administrative menus management page.
 */
export default async function AdminMenusPage() {
  await requireAdmin();

  return <MenusManager />;
}
