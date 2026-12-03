import type { ReactNode } from "react";

export const inputCls =
  "w-full rounded-xl border border-forest-200 bg-cream-50 px-3.5 py-3 placeholder:text-forest-600/50";
export const btnCls = "bg-forest-700 text-white px-4 py-2 rounded-xl font-semibold hover:bg-forest-600";
export const btnAltCls =
  "border border-forest-700 text-forest-700 px-4 py-1.5 rounded-xl text-sm font-semibold hover:bg-forest-50";
export const bigBtnCls =
  "block w-full text-center bg-forest-700 text-white rounded-xl font-semibold py-3.5 text-lg hover:bg-forest-600";
export const ghostBtnCls =
  "block w-full text-center border-[1.5px] border-forest-700 text-forest-700 rounded-xl font-semibold py-3 text-lg hover:bg-forest-50";

export function ErrorMsg({ error }: { error?: string }) {
  return error ? (
    <p role="alert" className="text-sm text-terracotta-600 bg-white border border-terracotta-500/30 rounded-lg px-3 py-2">
      {error}
    </p>
  ) : null;
}

/** Input with a leading icon (and optional trailing node) inside one rounded box. */
export function IconField({ icon, trailing, children }: { icon?: ReactNode; trailing?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex items-center gap-2.5 rounded-xl border border-forest-200 bg-cream-50 px-3.5 text-forest-600 focus-within:outline focus-within:outline-2 focus-within:outline-forest-500">
      {icon}
      <div className="flex-1 min-w-0 [&>input]:w-full [&>input]:bg-transparent [&>input]:py-3 [&>input]:text-forest-700 [&>input]:outline-none [&>input]:placeholder:text-forest-600/50">
        {children}
      </div>
      {trailing}
    </div>
  );
}

export function LogoMark({ size = 30, round = false }: { size?: number; round?: boolean }) {
  return (
    <span
      className={`inline-flex items-center justify-center bg-forest-700 text-white font-serif font-bold leading-none ${round ? "rounded-full" : "rounded-lg"}`}
      style={{ width: size, height: size, fontSize: size * 0.7 }}
      aria-hidden="true"
    >
      F
    </span>
  );
}

export function LeafDivider() {
  return (
    <div className="flex items-center justify-center gap-3 text-forest-500" aria-hidden="true">
      <span className="h-px w-16 bg-forest-200" />
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 21v-9" /><path d="M12 13c0-4 3-6 7-6 0 4-3 6-7 6z" /><path d="M12 15c0-3-2-5-6-5 0 3 2 5 6 5z" />
      </svg>
      <span className="h-px w-16 bg-forest-200" />
    </div>
  );
}
