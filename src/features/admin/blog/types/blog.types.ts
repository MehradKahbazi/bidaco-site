export type PostStatus = "published" | "draft" | "scheduled";

export type BlogCategory = {
  id: string;
  title: string;
  slug: string;
};

export type AdminPost = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  categoryId: string;
  categoryTitle: string;
  author: string;
  status: PostStatus;
  views: number;
  createdAt: string;
  publishedAt?: string;
  updatedAt: string;
};
