import { notFound } from "next/navigation";

import ProductForm from "@/features/admin/products/components/ProductForm";
import { mockAdminProducts } from "@/features/admin/products/data/products.mock";

type EditProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditProductPage({
  params,
}: EditProductPageProps) {
  const { id } = await params;

  const product = mockAdminProducts.find((item) => item.id === id);

  if (!product) {
    notFound();
  }

  return <ProductForm initialProduct={product} />;
}
