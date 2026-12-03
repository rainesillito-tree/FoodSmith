import Link from "next/link";
import Avatar from "./Avatar";
import { toggleLike } from "@/app/actions";
import type { PostWithMeta } from "@/lib/posts";

export default function PostCard({ post, signedIn }: { post: PostWithMeta; signedIn: boolean }) {
  const liked = post.likes.length > 0;
  return (
    <article className="bg-white rounded-xl border border-cream-200 p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <Avatar user={post.author} />
        <div className="min-w-0">
          <Link href={`/u/${post.author.username}`} className="font-semibold hover:underline">{post.author.displayName}</Link>
          <div className="text-xs text-forest-600">@{post.author.username} · {post.createdAt.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</div>
        </div>
      </div>
      <Link href={`/post/${post.id}`} className="block mt-3 whitespace-pre-wrap break-words">{post.body}</Link>
      {post.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/uploads/${post.image}`} alt="" className="mt-3 rounded-lg w-full max-h-96 object-cover" />
      )}
      {post.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <Link key={t.id} href={`/tag/${t.name}`} className="text-sm text-terracotta-600 hover:underline">#{t.name}</Link>
          ))}
        </div>
      )}
      <div className="mt-3 flex items-center gap-5 text-sm">
        {signedIn ? (
          <form action={toggleLike}>
            <input type="hidden" name="postId" value={post.id} />
            <button className={liked ? "text-terracotta-600 font-semibold" : "text-forest-600"} aria-pressed={liked}>
              {liked ? "♥" : "♡"} {post._count.likes}
            </button>
          </form>
        ) : (
          <span className="text-forest-600">♡ {post._count.likes}</span>
        )}
        <Link href={`/post/${post.id}`} className="text-forest-600 hover:underline">💬 {post._count.comments}</Link>
      </div>
    </article>
  );
}
