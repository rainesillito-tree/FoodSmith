import Link from "next/link";
import { notFound } from "next/navigation";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { postInclude } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import Avatar from "@/components/Avatar";
import { addComment, deletePost } from "@/app/actions";
import { inputCls, btnCls } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function PostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getUser();
  const post = await db.post.findUnique({
    where: { id },
    include: { ...postInclude(user?.id), comments: { orderBy: { createdAt: "asc" }, include: { author: true } } },
  });
  if (!post) notFound();
  return (
    <>
      <PostCard post={post} signedIn={!!user} />
      {user?.id === post.authorId && (
        <form action={deletePost}>
          <input type="hidden" name="postId" value={post.id} />
          <button className="text-sm text-terracotta-600 underline">Delete post</button>
        </form>
      )}
      <h2 className="font-semibold">Comments ({post.comments.length})</h2>
      <ul className="space-y-3">
        {post.comments.map((c) => (
          <li key={c.id} className="flex gap-3">
            <Avatar user={c.author} size={32} />
            <div className="bg-white border border-cream-200 rounded-lg px-3 py-2 flex-1 break-words">
              <Link href={`/u/${c.author.username}`} className="text-sm font-semibold hover:underline">{c.author.displayName}</Link>
              <p className="whitespace-pre-wrap">{c.body}</p>
            </div>
          </li>
        ))}
      </ul>
      {user ? (
        <form action={addComment} className="flex gap-2">
          <input type="hidden" name="postId" value={post.id} />
          <input name="body" required maxLength={1000} placeholder="Add a comment" className={inputCls} />
          <button className={btnCls}>Send</button>
        </form>
      ) : (
        <p className="text-sm"><Link href="/login" className="underline">Log in</Link> to comment.</p>
      )}
    </>
  );
}
