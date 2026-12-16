import InventoryManager from "@/features/admin/inventory/components/InventoryManager";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the administrative inventory management page.
 *
 * Inventory access also requires warehouse read permission because
 * the inventory interface loads warehouse data for its filters.
 *
 * @returns Administrative inventory management page.
 */
export default async function AdminInventoryPage() {
  await requireAdminPermission("inventory.read");
  await requireAdminPermission("warehouses.read");

  return <InventoryManager />;
}
