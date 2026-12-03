import Link from "next/link";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { listPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";

export const dynamic = "force-dynamic";

export default async function Home() {
  const user = await getUser();
  if (!user)
    return (
      <section className="text-center py-12 space-y-4">
        <h1 className="text-3xl font-bold">Grow. Preserve. Share.</h1>
        <p>A practical social network for people who grow food and preserve it.</p>
        <div className="flex justify-center gap-3">
          <Link href="/signup" className="bg-forest-700 text-white px-4 py-2 rounded-lg">Sign up</Link>
          <Link href="/explore" className="border border-forest-700 px-4 py-2 rounded-lg">Explore</Link>
        </div>
      </section>
    );
  const follows = await db.follow.findMany({ where: { followerId: user.id }, select: { followingId: true } });
  const ids = [user.id, ...follows.map((f) => f.followingId)];
  const posts = await listPosts({ authorId: { in: ids } }, user.id);
  return (
    <>
      <h1 className="text-xl font-bold">Following</h1>
      {posts.length === 0 && (
        <p className="text-forest-600">Nothing yet. <Link href="/explore" className="underline">Explore</Link> to find growers to follow, or <Link href="/new" className="underline">share your first post</Link>.</p>
      )}
      {posts.map((p) => <PostCard key={p.id} post={p} signedIn />)}
    </>
  );
}
