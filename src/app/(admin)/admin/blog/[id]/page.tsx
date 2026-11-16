import { notFound } from "next/navigation";

import PostForm from "@/features/admin/blog/components/PostForm";
import { mockPosts } from "@/features/admin/blog/data/posts.mock";

type PageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage({ params }: PageProps) {
  const { id } = await params;

  const post = mockPosts.find((item) => item.id === id);

  if (!post) {
    notFound();
  }

  return <PostForm mode="edit" initialData={post} />;
}
