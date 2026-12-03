import { getUser } from "@/lib/auth";
import { listPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export const dynamic = "force-dynamic";

export default async function TagPage({ params }: { params: Promise<{ tag: string }> }) {
  const tag = decodeURIComponent((await params).tag).toLowerCase();
  const user = await getUser();
  const posts = await listPosts({ tags: { some: { name: tag } } }, user?.id);
  return (
    <>
      <h1 className="font-serif font-semibold text-3xl text-terracotta-600">#{tag}</h1>
      {posts.length === 0 && <p className="text-forest-600">No posts with this tag yet.</p>}
      {posts.map((p) => <PostCard key={p.id} post={p} signedIn={!!user} />)}
    </>
  );
}
