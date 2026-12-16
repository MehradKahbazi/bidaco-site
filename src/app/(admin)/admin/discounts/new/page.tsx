import DiscountForm from "@/features/admin/discounts/components/DiscountForm";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the discount creation page.
 */
export default async function NewDiscountPage() {
  await requireAdminPermission("discounts.create");

  return <DiscountForm mode="create" />;
}
