import { notFound } from "next/navigation";
import BannerForm from "@/features/admin/banners/components/BannerForm";
import { mockBanners } from "@/features/admin/banners/data/banners.mock";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditBannerPage({ params }: PageProps) {
  const { id } = await params;

  const banner = mockBanners.find((item) => item.id === id);

  if (!banner) {
    notFound();
  }

  return <BannerForm mode="edit" initialData={banner} />;
}
