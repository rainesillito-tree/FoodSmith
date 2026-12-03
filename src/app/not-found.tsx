import Link from "next/link";
import { LeafDivider, bigBtnCls } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="max-w-sm mx-auto text-center py-12 space-y-5">
      <LeafDivider />
      <h1 className="font-serif font-semibold text-3xl">Nothing growing here</h1>
      <p className="text-forest-600 text-lg leading-relaxed">We couldn&apos;t find that page, but there is plenty to read back home.</p>
      <Link href="/" className={bigBtnCls}>Back to Foodsmith</Link>
    </section>
  );
}
