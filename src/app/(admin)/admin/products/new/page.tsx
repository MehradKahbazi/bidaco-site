import ProductForm from "@/features/admin/products/form/ProductForm";
import { requireAdminPermissions } from "@/lib/auth/permissions";

/**
 * Renders the new product creation page.
 *
 * The product form requires read access to its catalog dependencies.
 *
 * @returns Empty product creation form.
 */
export default async function NewProductPage() {
  await requireAdminPermissions(
    "products.create",
    "categories.read",
    "brands.read",
    "warehouses.read",
    "attributes.read",
  );

  return <ProductForm />;
}
