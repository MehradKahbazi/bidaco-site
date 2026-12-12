import { notFound } from "next/navigation";

import DiscountForm from "@/features/admin/discounts/components/DiscountForm";

type PageProps = {
  params: Promise<{ id: string }>;
};

/**
 * Renders the administrative coupon edit page.
 *
 * @param props - Dynamic route parameters.
 * @returns Coupon edit form.
 */
export default async function EditDiscountPage({ params }: PageProps) {
  const { id } = await params;
  const couponId = Number(id);

  if (!Number.isInteger(couponId) || couponId <= 0) {
    notFound();
  }

  return <DiscountForm mode="edit" couponId={couponId} />;
}
