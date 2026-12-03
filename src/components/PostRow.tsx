import Link from "next/link";
import { Calendar, Sprout } from "./icons";
import { deletePost } from "@/app/actions";
import { parts, ago } from "@/lib/text";

type Row = { id: string; body: string; image: string | null; createdAt: Date };

/** Compact post row for profile lists: thumbnail, headline, short description, date pill. */
export default function PostRow({ post, mine }: { post: Row; mine: boolean }) {
  const { title, rest } = parts(post.body);
  return (
    <div className="relative flex gap-3 bg-cream-50 border border-cream-200 rounded-2xl p-2.5">
      <Link href={`/post/${post.id}`} className="shrink-0">
        {post.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={`/uploads/${post.image}`} alt="" className="w-28 h-28 rounded-xl object-cover" />
        ) : (
          <span className="w-28 h-28 rounded-xl bg-forest-100 text-forest-500 flex items-center justify-center">
            <Sprout className="h-10 w-10" />
          </span>
        )}
      </Link>
      <div className="min-w-0 flex-1 py-0.5 flex flex-col">
        <Link href={`/post/${post.id}`}>
          <h3 className="font-serif font-semibold text-lg leading-snug pr-7 break-words">{title}</h3>
          {rest && <p className="line-clamp-2 mt-0.5 text-sm text-forest-600 break-words">{rest}</p>}
        </Link>
        <span className="mt-auto inline-flex items-center gap-1.5 self-start bg-forest-100 text-forest-700 text-sm rounded-lg px-2.5 py-1">
          <Calendar className="h-4 w-4" /> {ago(post.createdAt)}
        </span>
      </div>
      {mine && (
        <details className="absolute top-2 right-3">
          <summary className="list-none cursor-pointer text-forest-600 text-xl leading-none tracking-widest px-1 [&::-webkit-details-marker]:hidden" aria-label="Post options">
            ···
          </summary>
          <form action={deletePost} className="absolute right-0 mt-1 z-10 bg-white border border-cream-200 rounded-lg shadow px-3 py-2">
            <input type="hidden" name="postId" value={post.id} />
            <button className="text-sm text-terracotta-600 whitespace-nowrap">Delete post</button>
          </form>
        </details>
      )}
    </div>
  );
}
