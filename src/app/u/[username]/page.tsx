import Link from "next/link";
import { notFound } from "next/navigation";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import PostRow from "@/components/PostRow";
import { Back, Pencil, Pin, Sprout, Chevron } from "@/components/icons";
import { toggleFollow, updateProfile } from "@/app/actions";
import { inputCls, btnCls, ErrorMsg } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function Profile({
  params,
  searchParams,
}: {
  params: Promise<{ username: string }>;
  searchParams: Promise<{ error?: string; edit?: string; all?: string }>;
}) {
  const { username } = await params;
  const { error, edit, all } = await searchParams;
  const viewer = await getUser();
  const profile = await db.user.findUnique({
    where: { username: username.toLowerCase() },
    include: { _count: { select: { followers: true, following: true, posts: true } } },
  });
  if (!profile) notFound();
  const isMe = viewer?.id === profile.id;
  const isFollowing = viewer && !isMe
    ? !!(await db.follow.findUnique({ where: { followerId_followingId: { followerId: viewer.id, followingId: profile.id } } }))
    : false;
  const posts = await db.post.findMany({
    where: { authorId: profile.id },
    orderBy: { createdAt: "desc" },
    take: all ? 50 : 4,
    select: { id: true, body: true, image: true, createdAt: true },
  });
  const hasMore = !all && profile._count.posts > 3;
  const shown = all ? posts : posts.slice(0, 3);
  const editing = isMe && (edit === "1" || !!error);
  const chip = "inline-flex items-center gap-2 bg-forest-100 text-forest-700 rounded-xl px-4 py-2 text-left";
  return (
    <div className="max-w-lg mx-auto">
      <div className="relative flex justify-center pt-1 pb-4">
        {!isMe && <Link href="/" className="absolute left-0 top-0 text-forest-700" aria-label="Back"><Back /></Link>}
        {isMe && (
          <Link href={`/u/${profile.username}?edit=1`} className="absolute right-0 top-0 inline-flex items-center gap-1.5 border border-terracotta-500 text-terracotta-600 rounded-full px-4 py-2 text-sm font-medium hover:bg-white">
            <Pencil className="h-[1.1rem] w-[1.1rem]" /> Edit profile
          </Link>
        )}
        {viewer && !isMe && (
          <form action={toggleFollow} className="absolute right-0 top-0">
            <input type="hidden" name="userId" value={profile.id} />
            <button className={`rounded-full px-5 py-2 text-sm font-semibold ${isFollowing ? "border border-forest-700 text-forest-700 hover:bg-forest-50" : "bg-forest-700 text-white hover:bg-forest-600"}`}>
              {isFollowing ? "Unfollow" : "Follow"}
            </button>
          </form>
        )}
        <div className="pt-10">
          {profile.avatar ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/uploads/${profile.avatar}`} alt="" className="rounded-full object-cover bg-forest-100 w-[150px] h-[150px]" />
          ) : (
            <span className="rounded-full bg-forest-100 text-cream-50 flex items-center justify-center w-[150px] h-[150px]">
              <svg viewBox="0 0 64 64" className="h-20 w-20" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M32 56V30" /><path d="M32 34c0-9 6-15 16-15 0 10-6 16-16 15z" /><path d="M32 42c0-8-5-12-14-12 0 8 5 13 14 12z" /><path d="M32 28c0-7-4-12-11-12 0 7 4 12 11 12z" />
              </svg>
            </span>
          )}
        </div>
      </div>
      <div className="text-center space-y-3">
        <h1 className="font-serif font-semibold text-4xl leading-tight break-words">{profile.displayName}</h1>
        <p className="text-sm text-forest-600">@{profile.username}</p>
        {profile.bio && <p className="text-lg text-forest-600 leading-relaxed whitespace-pre-wrap break-words">{profile.bio}</p>}
        {(profile.location || profile.growing) && (
          <div className="flex flex-col items-start gap-2.5 pt-1 text-[17px]">
            {profile.location && <span className={chip}><Pin /> {profile.location}</span>}
            {profile.growing && <span className={chip}><Sprout /> Currently growing {profile.growing}</span>}
          </div>
        )}
        <p className="text-sm text-forest-600 pt-1">{profile._count.posts} posts · {profile._count.followers} followers · {profile._count.following} following</p>
      </div>
      <div className="mt-6">
        {editing && (
          <form action={updateProfile} className="bg-cream-50 border border-cream-200 rounded-2xl p-4 space-y-3 mb-6">
            <ErrorMsg error={error} />
            <input name="displayName" defaultValue={profile.displayName} placeholder="Display name" className={inputCls} />
            <textarea name="bio" defaultValue={profile.bio} rows={3} maxLength={300} placeholder="Bio" className={inputCls} />
            <input name="location" defaultValue={profile.location} maxLength={60} placeholder="Where you grow (optional)" className={inputCls} />
            <input name="growing" defaultValue={profile.growing} maxLength={80} placeholder="Currently growing, e.g. tomatoes, garlic" className={inputCls} />
            <label className="block text-sm text-forest-600">
              Photo
              <input name="avatar" type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="block mt-1 text-sm" />
            </label>
            <div className="flex items-center gap-3">
              <button className={btnCls}>Save</button>
              <Link href={`/u/${profile.username}`} className="text-forest-600">Cancel</Link>
            </div>
          </form>
        )}
        <div className="flex items-baseline justify-between mb-3">
          <h2 className="font-serif font-semibold text-2xl">Recent posts</h2>
          {hasMore && (
            <Link href={`/u/${profile.username}?all=1`} className="text-terracotta-600 inline-flex items-center gap-1">
              View all <Chevron className="h-[1.1rem] w-[1.1rem]" />
            </Link>
          )}
        </div>
        <div className="space-y-3">
          {shown.length === 0 && <p className="text-forest-600">No posts yet.</p>}
          {shown.map((p) => <PostRow key={p.id} post={p} mine={isMe} />)}
        </div>
      </div>
    </div>
  );
}
