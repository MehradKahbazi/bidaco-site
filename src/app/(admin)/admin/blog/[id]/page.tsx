import { notFound } from "next/navigation";

import PostForm from "@/features/admin/blog/components/PostForm";
import { mockPosts } from "@/features/admin/blog/data/posts.mock";
import { requireAdminPermission } from "@/lib/auth/permissions";

type PageProps = {
  params: Promise<{ id: string }>;
};

/**
 * Renders the blog post editing page.
 *
 * @param props - Dynamic route parameters.
 * @returns Blog post editing form.
 */
export default async function EditPostPage({ params }: PageProps) {
  await requireAdminPermission("blog.update");

  const { id } = await params;

  const post = mockPosts.find((item) => item.id === id);

  if (!post) {
    notFound();
  }

  return <PostForm mode="edit" initialData={post} />;
}
