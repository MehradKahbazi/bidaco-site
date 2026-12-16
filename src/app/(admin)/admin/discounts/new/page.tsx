import DiscountForm from "@/features/admin/discounts/components/DiscountForm";
import { requireAdminPermissions } from "@/lib/auth/permissions";

/**
 * Renders the discount creation page.
 *
 * The form loads product and category options for coupon assignments.
 *
 * @returns Authorized discount creation form.
 */
export default async function NewDiscountPage() {
  await requireAdminPermissions(
    "discounts.read",
    "discounts.create",
    "products.read",
    "categories.read",
  );

  return <DiscountForm mode="create" />;
}
