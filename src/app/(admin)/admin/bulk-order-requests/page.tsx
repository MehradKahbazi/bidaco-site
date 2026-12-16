import BulkOrderRequestsTable from "@/features/admin/bulk-order-requests/components/BulkOrderRequestsTable";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the administrative bulk order request list.
 *
 * @returns Bulk order request management page.
 */
export default async function AdminBulkOrderRequestsPage() {
  await requireAdminPermission("bulk-order-requests.read");

  return <BulkOrderRequestsTable />;
}
