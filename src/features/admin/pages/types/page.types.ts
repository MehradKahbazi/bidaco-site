export type CmsPageStatus = "published" | "draft" | "scheduled";

export type AdminCmsPage = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  metaTitle: string;
  metaDescription: string;
  status: CmsPageStatus;
  showInMenu: boolean;
  author: string;
  createdAt: string;
  updatedAt: string;
  publishedAt?: string;
};
