"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Leaf, Sprout, PlusCircle, Person } from "./icons";

export default function BottomNav({ user }: { user: { username: string } | null }) {
  const path = usePathname();
  const items = [
    { href: "/", label: "Home", Icon: Leaf, on: path === "/" },
    { href: "/explore", label: "Explore", Icon: Sprout, on: path.startsWith("/explore") || path.startsWith("/tag") },
    { href: user ? "/new" : "/signup", label: "Post", Icon: PlusCircle, on: path === "/new" || path === "/signup" },
    {
      href: user ? `/u/${user.username}` : "/login",
      label: user ? "Profile" : "Log in",
      Icon: Person,
      on: path.startsWith("/u/") || path === "/login",
    },
  ];
  return (
    <nav
      className="sm:hidden fixed bottom-0 inset-x-0 z-10 bg-cream-50 border-t border-cream-200 grid grid-cols-4"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {items.map(({ href, label, Icon, on }) => (
        <Link
          key={label}
          href={href}
          className={`flex flex-col items-center gap-0.5 pt-2.5 pb-2 text-xs ${on ? "text-terracotta-600 font-semibold" : "text-forest-700"}`}
        >
          <Icon />
          {label}
        </Link>
      ))}
    </nav>
  );
}
