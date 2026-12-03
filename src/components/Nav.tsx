import Link from "next/link";
import Image from "next/image";
import { logout } from "@/app/actions";

type U = { username: string } | null;

export function Header({ user }: { user: U }) {
  return (
    <header className="sticky top-0 z-10 bg-cream-100/90 backdrop-blur border-b border-cream-200">
      <div className="max-w-2xl mx-auto px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Image src="/logo.svg" alt="" width={28} height={28} /> Foodsmith
        </Link>
        <nav className="hidden sm:flex items-center gap-5 text-sm">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/explore" className="hover:underline">Explore</Link>
          {user ? (
            <>
              <Link href="/new" className="bg-forest-700 text-white px-3 py-1.5 rounded-lg">New post</Link>
              <Link href={`/u/${user.username}`} className="hover:underline">Profile</Link>
              <form action={logout}><button className="hover:underline">Log out</button></form>
            </>
          ) : (
            <>
              <Link href="/login" className="hover:underline">Log in</Link>
              <Link href="/signup" className="bg-forest-700 text-white px-3 py-1.5 rounded-lg">Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export function BottomNav({ user }: { user: U }) {
  const items = [
    { href: "/", label: "Home", icon: "🏡" },
    { href: "/explore", label: "Explore", icon: "🔎" },
    { href: user ? "/new" : "/signup", label: "Post", icon: "➕" },
    { href: user ? `/u/${user.username}` : "/login", label: user ? "Profile" : "Log in", icon: "🌱" },
  ];
  return (
    <nav className="sm:hidden fixed bottom-0 inset-x-0 z-10 bg-white border-t border-cream-200 grid grid-cols-4">
      {items.map((i) => (
        <Link key={i.label} href={i.href} className="flex flex-col items-center py-2 text-xs text-forest-700">
          <span className="text-lg leading-none">{i.icon}</span>
          {i.label}
        </Link>
      ))}
    </nav>
  );
}
