import ProductForm from "@/features/admin/products/form/ProductForm";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the new product creation page.
 *
 * @returns Empty product creation form.
 */
export default async function NewProductPage() {
  await requireAdminPermission("products.create");

  return <ProductForm />;
}
