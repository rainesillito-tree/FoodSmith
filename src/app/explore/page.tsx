import Link from "next/link";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { listPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export const dynamic = "force-dynamic";

export default async function Explore() {
  const user = await getUser();
  const [posts, tags] = await Promise.all([
    listPosts({}, user?.id),
    db.tag.findMany({ orderBy: { posts: { _count: "desc" } }, take: 12, where: { posts: { some: {} } } }),
  ]);
  return (
    <>
      <div>
        <h1 className="font-serif font-semibold text-3xl">Explore</h1>
        <p className="text-forest-600 mt-1">See what growers are harvesting, preserving and sharing.</p>
      </div>
      {tags.length > 0 && <p className="text-xs font-semibold tracking-wider text-forest-700 pt-1">POPULAR TAGS</p>}
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <Link key={t.id} href={`/tag/${t.name}`} className="text-sm bg-forest-100 text-forest-700 rounded-full px-3.5 py-1 hover:bg-forest-200">#{t.name}</Link>
        ))}
      </div>
      {posts.length === 0 && <p className="text-forest-600">No posts yet. Be the first!</p>}
      {posts.map((p) => <PostCard key={p.id} post={p} signedIn={!!user} />)}
    </>
  );
}
