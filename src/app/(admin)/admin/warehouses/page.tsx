import WarehousesManager from "@/features/admin/warehouses/components/WarehousesManager";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Administrative warehouse management page.
 */
export default async function AdminWarehousesPage() {
  await requireAdminPermission("warehouses.read");

  return <WarehousesManager />;
}
