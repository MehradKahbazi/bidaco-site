export type AdminCategoryStatus = "active" | "inactive";

export type AdminCategory = {
  id: string;
  title: string;
  slug: string;
  description: string;
  parentId: string | null;
  productCount: number;
  status: AdminCategoryStatus;
  image: string;
  createdAt: string;
};
