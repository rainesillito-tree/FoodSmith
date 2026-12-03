export const inputCls = "w-full rounded-lg border border-cream-200 bg-white px-3 py-2";
export const btnCls = "bg-forest-700 text-white px-4 py-2 rounded-lg font-medium hover:bg-forest-600";
export const btnAltCls = "border border-forest-700 text-forest-700 px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-forest-50";

export function ErrorMsg({ error }: { error?: string }) {
  return error ? <p role="alert" className="text-sm text-terracotta-600 bg-white border border-terracotta-500/30 rounded-lg px-3 py-2">{error}</p> : null;
}
