import PostsTable from "@/features/admin/blog/components/PostsTable";
import { requireAdminPermission } from "@/lib/auth/permissions";

/**
 * Renders the administrative blog posts list.
 */
export default async function BlogPage() {
  await requireAdminPermission("blog.read");

  return <PostsTable />;
}
