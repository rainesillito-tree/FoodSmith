import Link from "next/link";
import { login } from "../actions";
import { btnCls, bigBtnCls, ErrorMsg, IconField, LogoMark } from "@/components/ui";
import { UserIcon, Lock } from "@/components/icons";

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <form action={login} className="max-w-sm mx-auto space-y-4">
      <div className="text-center space-y-3 pb-2">
        <LogoMark size={64} round />
        <div className="font-serif font-semibold text-3xl">Foodsmith</div>
      </div>
      <h1 className="font-serif font-semibold text-3xl text-center">Welcome back</h1>
      <ErrorMsg error={error} />
      <div className="bg-cream-50 border border-cream-200 rounded-2xl p-4 space-y-4">
        <div>
          <label htmlFor="username" className="block font-semibold text-forest-600 mb-1.5">Username</label>
          <IconField icon={<UserIcon />}>
            <input id="username" name="username" placeholder="your_username" required autoCapitalize="none" autoComplete="username" />
          </IconField>
        </div>
        <div>
          <label htmlFor="password" className="block font-semibold text-forest-600 mb-1.5">Password</label>
          <IconField icon={<Lock />}>
            <input id="password" name="password" type="password" placeholder="Password" required autoComplete="current-password" />
          </IconField>
        </div>
      </div>
      <button className={bigBtnCls}>Log in</button>
      <p className="text-center text-sm">New here? <Link href="/signup" className="text-terracotta-600 underline">Create an account</Link></p>
    </form>
  );
}
