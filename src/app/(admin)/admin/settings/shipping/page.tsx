import ShippingMethodsManager from "@/features/admin/shipping/components/ShippingMethodsManager";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Administrative shipping method management page.
 *
 * @returns Shipping settings page.
 */
export default async function AdminShippingSettingsPage() {
  await requireAdminPermission("shipping.read");

  return <ShippingMethodsManager />;
}
