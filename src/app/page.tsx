import Link from "next/link";
import { getUser } from "@/lib/auth";
import { db } from "@/lib/db";
import { listPosts } from "@/lib/posts";
import PostCard from "@/components/PostCard";
import { GrowIcon, JarIcon, HandsIcon } from "@/components/icons";
import { LogoMark, LeafDivider, bigBtnCls, ghostBtnCls } from "@/components/ui";

export const dynamic = "force-dynamic";

const steps = [
  { n: 1, Icon: GrowIcon, title: "Grow", text: "Cultivate your garden and share what you learn." },
  { n: 2, Icon: JarIcon, title: "Preserve", text: "Preserve your harvests and discover new recipes." },
  { n: 3, Icon: HandsIcon, title: "Share", text: "Connect with a community that cares about good food." },
];

export default async function Home() {
  const user = await getUser();
  if (!user)
    return (
      <section className="max-w-md mx-auto text-center pt-4 pb-6 space-y-6">
        <div className="flex items-center justify-center gap-3 font-serif font-semibold text-3xl">
          <LogoMark size={52} /> Foodsmith
        </div>
        <h1 className="font-serif font-semibold text-5xl leading-[1.05] pt-4">Grow. Preserve. Share.</h1>
        <p className="text-lg text-forest-600 leading-relaxed">
          A home for gardeners and food lovers.<br />
          Share tips, recipes, and harvests.<br />
          Build a kinder, greener community.
        </p>
        <div className="space-y-3 px-4">
          <Link href="/signup" className={bigBtnCls}>Join Foodsmith</Link>
          <Link href="/explore" className={ghostBtnCls}>Explore posts</Link>
        </div>
        <div className="grid grid-cols-3 gap-3 pt-2 text-center">
          {steps.map(({ n, Icon, title, text }) => (
            <div key={n} className="relative bg-cream-50 border border-cream-200 rounded-2xl px-2 pt-8 pb-4 text-forest-700">
              <span className="absolute top-2.5 left-2.5 w-6 h-6 rounded-md bg-forest-700 text-white text-sm font-semibold flex items-center justify-center">{n}</span>
              <div className="flex justify-center"><Icon /></div>
              <h3 className="font-serif font-semibold text-xl mt-2">{title}</h3>
              <p className="text-[13px] leading-snug text-forest-600 mt-1">{text}</p>
            </div>
          ))}
        </div>
        <div className="pt-4"><LeafDivider /></div>
        <p className="text-sm"><Link href="/login" className="underline text-forest-600">Already a member? Log in</Link></p>
      </section>
    );
  const follows = await db.follow.findMany({ where: { followerId: user.id }, select: { followingId: true } });
  const ids = [user.id, ...follows.map((f) => f.followingId)];
  const posts = await listPosts({ authorId: { in: ids } }, user.id);
  return (
    <>
      <h1 className="font-serif font-semibold text-3xl">Following</h1>
      {posts.length === 0 && (
        <p className="text-forest-600">Nothing yet. <Link href="/explore" className="underline">Explore</Link> to find growers to follow, or <Link href="/new" className="underline">share your first post</Link>.</p>
      )}
      {posts.map((p) => <PostCard key={p.id} post={p} signedIn />)}
    </>
  );
}
