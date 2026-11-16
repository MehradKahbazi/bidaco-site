export type BlogCategoryStatus = "active" | "inactive";

export type AdminBlogCategory = {
  id: string;
  title: string;
  slug: string;
  description: string;
  status: BlogCategoryStatus;
  postCount: number;
  createdAt: string;
  updatedAt: string;
};
