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
  await requireAdminPermission("media.read");

  const { id } = await params;

  const banner = mockBanners.find((item) => item.id === id);

  if (!banner) {
    notFound();
  }

  return <BannerForm mode="edit" initialData={banner} />;
}
