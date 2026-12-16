import PostForm from "@/features/admin/blog/components/PostForm";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the blog post creation page.
 */
export default async function NewPostPage() {
  await requireAdminPermission("blog.create");

  return <PostForm mode="create" />;
}
