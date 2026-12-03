import { notFound } from "next/navigation";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { listPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import Avatar from "@/components/Avatar";
import { toggleFollow, updateProfile } from "@/app/actions";
import { inputCls, btnCls, btnAltCls, ErrorMsg } from "@/components/ui";

export const dynamic = "force-dynamic";

export default async function Profile({
  params,
  searchParams,
}: {
  params: Promise<{ username: string }>;
  searchParams: Promise<{ error?: string }>;
}) {
  const { username } = await params;
  const { error } = await searchParams;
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
  const posts = await listPosts({ authorId: profile.id }, viewer?.id);
  return (
    <>
      <section className="bg-white rounded-xl border border-cream-200 p-4 flex gap-4 items-start">
        <Avatar user={profile} size={72} />
        <div className="flex-1 min-w-0">
          <h1 className="text-xl font-bold">{profile.displayName}</h1>
          <p className="text-sm text-forest-600">@{profile.username}</p>
          {profile.bio && <p className="mt-2 whitespace-pre-wrap break-words">{profile.bio}</p>}
          <p className="mt-2 text-sm">{profile._count.posts} posts · {profile._count.followers} followers · {profile._count.following} following</p>
        </div>
        {viewer && !isMe && (
          <form action={toggleFollow}>
            <input type="hidden" name="userId" value={profile.id} />
            <button className={isFollowing ? btnAltCls : btnCls}>{isFollowing ? "Unfollow" : "Follow"}</button>
          </form>
        )}
      </section>
      {isMe && (
        <details className="bg-white rounded-xl border border-cream-200 p-4" open={!!error}>
          <summary className="cursor-pointer font-medium">Edit profile</summary>
          <form action={updateProfile} className="mt-3 space-y-3">
            <ErrorMsg error={error} />
            <input name="displayName" defaultValue={profile.displayName} placeholder="Display name" className={inputCls} />
            <textarea name="bio" defaultValue={profile.bio} rows={3} maxLength={300} placeholder="Bio" className={inputCls} />
            <input name="avatar" type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="text-sm" />
            <div><button className={btnCls}>Save</button></div>
          </form>
        </details>
      )}
      {posts.map((p) => <PostCard key={p.id} post={p} signedIn={!!viewer} />)}
    </>
  );
}
