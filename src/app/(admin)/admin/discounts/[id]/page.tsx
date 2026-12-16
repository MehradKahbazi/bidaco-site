import { notFound } from "next/navigation";

import DiscountForm from "@/features/admin/discounts/components/DiscountForm";
import { requireAdminPermissions } from "@/lib/auth/permissions";

/**
 * Defines the dynamic route parameters for the discount edit page.
 */
type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Renders the administrative discount edit page.
 *
 * The edit form requires permission to read the existing coupon
 * and its product and category assignment options.
 *
 * @param props - Dynamic route parameters.
 * @returns Authorized discount edit form.
 */
export default async function EditDiscountPage({ params }: PageProps) {
  await requireAdminPermissions(
    "discounts.read",
    "discounts.update",
    "products.read",
    "categories.read",
  );

  const { id } = await params;
  const couponId = Number(id);

  if (!Number.isSafeInteger(couponId) || couponId <= 0) {
    notFound();
  }

  return <DiscountForm mode="edit" couponId={couponId} />;
}
