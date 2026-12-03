import type { Metadata } from "next";
import "./globals.css";
import { getUser } from "@/lib/auth";
import { Header, BottomNav } from "@/components/Nav";

export const metadata: Metadata = {
  title: "Foodsmith",
  description: "Grow. Preserve. Share.",
  icons: { icon: "/logo.svg" },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getUser();
  return (
    <html lang="en">
      <body className="min-h-screen">
        <Header user={user} />
        <main className="max-w-2xl mx-auto px-4 py-6 pb-24 sm:pb-8 space-y-4">{children}</main>
        <BottomNav user={user} />
      </body>
    </html>
  );
}
