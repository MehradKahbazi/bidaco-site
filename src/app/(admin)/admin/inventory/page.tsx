import InventoryManager from "@/features/admin/inventory/components/InventoryManager";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the administrative inventory management page.
 */
export default async function AdminInventoryPage() {
  await requireAdminPermission("inventory.read");

  return <InventoryManager />;
}
