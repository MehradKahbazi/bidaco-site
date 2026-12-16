import OrdersTable from "@/features/admin/orders/components/orders-table/OrdersTable";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the administrative orders list.
 */
export default async function AdminOrdersPage() {
  await requireAdminPermission("orders.read");

  return <OrdersTable />;
}
