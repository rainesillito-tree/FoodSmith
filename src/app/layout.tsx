import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { getUser } from "@/lib/auth";
import { Header, BottomNav } from "@/components/Nav";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const serif = Source_Serif_4({ subsets: ["latin"], variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Foodsmith",
  description: "Grow. Preserve. Share.",
  icons: { icon: "/logo.svg" },
};

export const viewport: Viewport = { viewportFit: "cover" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const user = await getUser();
  return (
    <html lang="en" className={`${inter.variable} ${serif.variable}`}>
      <body className="min-h-screen">
        <Header user={user} />
        <main className="max-w-2xl mx-auto px-4 py-6 pb-28 sm:pb-10 space-y-4">{children}</main>
        <BottomNav user={user ? { username: user.username } : null} />
      </body>
    </html>
  );
}
