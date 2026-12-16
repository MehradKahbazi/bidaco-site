import DiscountsTable from "@/features/admin/discounts/components/DiscountsTable";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the administrative discounts list.
 */
export default async function DiscountsPage() {
  await requireAdminPermission("discounts.read");

  return <DiscountsTable />;
}
