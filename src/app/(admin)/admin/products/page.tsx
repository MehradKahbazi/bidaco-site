import ProductsTable from "@/features/admin/products/components/ProductsTable";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the administrative products list.
 */
export default async function AdminProductsPage() {
  await requireAdminPermission("products.read");

  return <ProductsTable />;
}
