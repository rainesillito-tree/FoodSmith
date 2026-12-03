import Link from "next/link";
import { signup } from "../actions";
import { bigBtnCls, ErrorMsg, IconField, LogoMark, LeafDivider } from "@/components/ui";
import { UserIcon, Person, Lock } from "@/components/icons";

export default async function Signup({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <form action={signup} className="max-w-sm mx-auto space-y-4">
      <div className="text-center space-y-3">
        <LogoMark size={64} round />
        <div className="font-serif font-semibold text-3xl">Foodsmith</div>
        <LeafDivider />
      </div>
      <h1 className="font-serif font-semibold text-3xl text-center pt-1">Create your account</h1>
      <ErrorMsg error={error} />
      <div className="bg-cream-50 border border-cream-200 rounded-2xl p-4 space-y-4">
        <div>
          <label htmlFor="displayName" className="block font-semibold text-forest-600 mb-1.5">Display name</label>
          <IconField icon={<UserIcon />}>
            <input id="displayName" name="displayName" placeholder="Your name" />
          </IconField>
        </div>
        <div>
          <label htmlFor="username" className="block font-semibold text-forest-600 mb-1.5">Username</label>
          <IconField icon={<Person />}>
            <input id="username" name="username" placeholder="your_username" required autoCapitalize="none" />
          </IconField>
        </div>
        <div>
          <label htmlFor="password" className="block font-semibold text-forest-600 mb-1.5">Password</label>
          <IconField icon={<Lock />}>
            <input id="password" name="password" type="password" placeholder="Create a password" required minLength={8} autoComplete="new-password" />
          </IconField>
          <p className="text-xs text-forest-600 mt-1.5">Must be at least 8 characters</p>
        </div>
      </div>
      <button className={bigBtnCls}>Create account</button>
      <p className="flex items-center justify-center gap-2 text-sm text-forest-600">
        <Lock className="h-4 w-4" /> We&apos;ll never share your information
      </p>
      <p className="text-center text-sm">Already a member? <Link href="/login" className="text-terracotta-600 underline">Log in</Link></p>
    </form>
  );
}
