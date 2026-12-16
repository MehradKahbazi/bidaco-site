import CustomersTable from "@/features/admin/customers/components/CustomersTable";
import { requireAdmin } from "@/lib/auth/server";

/**
 * Renders the administrative customers list.
 */
export default async function CustomersPage() {
  await requireAdmin();

  return <CustomersTable />;
}
