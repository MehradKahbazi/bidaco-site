import { notFound } from "next/navigation";

import ProductForm from "@/features/admin/products/form/ProductForm";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Defines the route parameters for the product edit page.
 */
type EditProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

/**
 * Renders the product edit page.
 *
 * The product is loaded by ProductForm through the authenticated
 * same-origin admin API route.
 *
 * @param props - Dynamic route parameters.
 * @returns Product edit form or the Next.js not-found page for invalid IDs.
 */
export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  await requireAdminPermission("products.update");

  const { id } = await params;
  const productId = Number(id);

  if (!Number.isSafeInteger(productId) || productId < 1) {
    notFound();
  }

  return <ProductForm productId={String(productId)} />;
}
