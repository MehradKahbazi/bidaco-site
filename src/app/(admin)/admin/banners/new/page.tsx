import BannerForm from "@/features/admin/banners/components/BannerForm";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the banner creation form.
 */
export default async function NewBannerPage() {
  await requireAdminPermission("banners.create");

  return <BannerForm mode="create" />;
}
