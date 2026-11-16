import { notFound } from "next/navigation";

import DiscountForm from "@/features/admin/discounts/components/DiscountForm";
import { mockDiscounts } from "@/features/admin/discounts/data/discounts.mock";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditDiscountPage({ params }: PageProps) {
  const { id } = await params;

  const discount = mockDiscounts.find((item) => item.id === id);

  if (!discount) {
    notFound();
  }

  return <DiscountForm mode="edit" initialData={discount} />;
}
