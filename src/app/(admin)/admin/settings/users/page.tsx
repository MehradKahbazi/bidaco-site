import AdminUsersManager from "@/features/admin/users/components/AdminUsersManager";
import { requireAdmin } from "@/lib/auth/server";

/**
 * Renders administrative user and staff permission management.
 */
export default async function AdminUsersPage() {
  await requireAdmin();

  return <AdminUsersManager />;
}
