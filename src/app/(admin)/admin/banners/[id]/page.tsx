import { notFound } from "next/navigation";

import BannerForm from "@/features/admin/banners/components/BannerForm";
import { mockBanners } from "@/features/admin/banners/data/banners.mock";
import { requireAdminPermission } from "@/lib/auth/permissions";

type PageProps = {
  params: Promise<{ id: string }>;
};

/**
 * Renders the banner editing form.
 *
 * @param props - Dynamic route parameters.
 * @returns Banner editing form.
 */
export default async function EditBannerPage({ params }: PageProps) {
  await requireAdminPermission("banners.read");

  const { id } = await params;
  const bannerId = Number(id);

  if (!Number.isInteger(bannerId) || bannerId <= 0) {
    notFound();
  }

  const banner = mockBanners.find((item) => item.id === bannerId);

  if (!banner) {
    notFound();
  }

  return <BannerForm mode="edit" initialData={banner} />;
}
