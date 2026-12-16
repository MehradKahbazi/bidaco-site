import { notFound } from "next/navigation";

import ProductForm from "@/features/admin/products/form/ProductForm";
import { requireAdminPermissions } from "@/lib/auth/permissions";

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
 * The product and its catalog dependencies are loaded through
 * authenticated same-origin API routes.
 *
 * @param props - Dynamic route parameters.
 * @returns Product edit form or the not-found page for invalid IDs.
 */
export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  await requireAdminPermissions(
    "products.read",
    "products.update",
    "categories.read",
    "brands.read",
    "warehouses.read",
    "attributes.read",
  );

  const { id } = await params;
  const productId = Number(id);

  if (!Number.isSafeInteger(productId) || productId < 1) {
    notFound();
  }

  return <ProductForm productId={String(productId)} />;
}
