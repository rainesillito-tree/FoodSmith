import Link from "next/link";
import { logout } from "@/app/actions";
import { LogoMark } from "./ui";

export { default as BottomNav } from "./BottomNav";

type U = { username: string } | null;

export function Header({ user }: { user: U }) {
  return (
    <header className="sticky top-0 z-10 bg-cream-100/90 backdrop-blur border-b border-cream-200">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-serif font-semibold text-xl">
          <LogoMark size={30} /> Foodsmith
        </Link>
        <nav className="hidden sm:flex items-center gap-6 text-sm">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/explore" className="hover:underline">Explore</Link>
          {user ? (
            <>
              <Link href="/new" className="bg-forest-700 text-white px-4 py-1.5 rounded-lg font-medium">New post</Link>
              <Link href={`/u/${user.username}`} className="hover:underline">Profile</Link>
              <form action={logout}><button className="hover:underline">Log out</button></form>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:underline">Log in</Link>
              <Link href="/signup" className="bg-forest-700 text-white px-4 py-1.5 rounded-lg font-medium">Join Foodsmith</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
