import Link from "next/link";
import { signup } from "../actions";
import { inputCls, btnCls, ErrorMsg } from "@/components/ui";

export default async function Signup({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <form action={signup} className="space-y-3 max-w-sm mx-auto">
      <h1 className="text-2xl font-bold">Join Foodsmith</h1>
      <ErrorMsg error={error} />
      <input name="displayName" placeholder="Display name" className={inputCls} />
      <input name="username" placeholder="Username" required className={inputCls} autoCapitalize="none" />
      <input name="password" type="password" placeholder="Password (8+ characters)" required minLength={8} className={inputCls} />
      <button className={btnCls}>Create account</button>
      <p className="text-sm">Already a member? <Link href="/login" className="text-terracotta-600 underline">Log in</Link></p>
    </form>
  );
}
