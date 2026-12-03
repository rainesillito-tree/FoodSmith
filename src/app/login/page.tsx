import Link from "next/link";
import { login } from "../actions";
import { inputCls, btnCls, ErrorMsg } from "@/components/ui";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <form action={login} className="space-y-3 max-w-sm mx-auto">
      <h1 className="text-2xl font-bold">Welcome back</h1>
      <ErrorMsg error={error} />
      <input name="username" placeholder="Username" required className={inputCls} autoCapitalize="none" />
      <input name="password" type="password" placeholder="Password" required className={inputCls} />
      <button className={btnCls}>Log in</button>
      <p className="text-sm">New here? <Link href="/signup" className="text-terracotta-600 underline">Create an account</Link></p>
    </form>
  );
}
