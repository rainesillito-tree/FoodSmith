import Link from "next/link";
import Avatar from "./Avatar";
import { Chat } from "./icons";
import { toggleLike } from "@/app/actions";
import { parts, ago } from "@/lib/text";
import type { PostWithMeta } from "@/lib/posts";

export default function PostCard({ post, signedIn }: { post: PostWithMeta; signedIn: boolean }) {
  const liked = post.likes.length > 0;
  const { title, rest } = parts(post.body);
  return (
    <article className="bg-cream-50 rounded-2xl border border-cream-200 p-4 shadow-sm">
      <div className="flex items-center gap-3">
        <Avatar user={post.author} />
        <div className="min-w-0">
          <Link href={`/u/${post.author.username}`} className="font-semibold hover:underline">{post.author.displayName}</Link>
          <div className="text-xs text-forest-600">@{post.author.username} · {ago(post.createdAt)}</div>
        </div>
      </div>
      <Link href={`/post/${post.id}`} className="block mt-3">
        <h3 className="font-serif font-semibold text-xl leading-snug break-words">{title}</h3>
        {rest && <p className="mt-1 text-[15px] text-forest-600 whitespace-pre-wrap break-words">{rest}</p>}
      </Link>
      {post.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`/uploads/${post.image}`} alt="" className="mt-3 rounded-xl w-full max-h-96 object-cover" />
      )}
      {post.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {post.tags.map((t) => (
            <Link key={t.id} href={`/tag/${t.name}`} className="text-sm bg-forest-100 text-forest-700 rounded-full px-3 py-0.5 hover:bg-forest-200">#{t.name}</Link>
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
        <Link href={`/post/${post.id}`} className="flex items-center gap-1.5 text-forest-600 hover:underline">
          <Chat className="h-[1.05rem] w-[1.05rem]" /> {post._count.comments}
        </Link>
      </div>
    </article>
  );
}
