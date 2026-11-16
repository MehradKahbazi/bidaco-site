export type AdminProductStatus = "published" | "draft" | "archived";

export type AdminProduct = {
  id: string;
  title: string;
  slug: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: AdminProductStatus;
  image?: string;
  createdAt: string;
};
