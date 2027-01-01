import { notFound } from "next/navigation";

import BannerEditPage from "@/features/admin/banners/components/BannerEditPage";
import { requireAdminPermission } from "@/lib/auth/permissions";

type PageProps = {
  params: Promise<{ id: string }>;
};

/**
 * Renders the banner editing page after validating the administrator's access.
 *
 * Banner data is retrieved by the client-side query after the page mounts.
 *
 * @param props - Dynamic route parameters.
 * @returns The banner editing page.
 */
export default async function EditBannerPage({ params }: PageProps) {
  await requireAdminPermission("banners.read");

  const { id } = await params;
  const bannerId = Number(id);

  if (!Number.isSafeInteger(bannerId) || bannerId < 1) {
    notFound();
  }

  return <BannerEditPage bannerId={bannerId} />;
}
