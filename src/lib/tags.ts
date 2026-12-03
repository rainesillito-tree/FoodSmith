export function extractTags(body: string, extra = ""): string[] {
  const found = new Set<string>();
  for (const m of `${body} ${extra}`.matchAll(/#([a-z0-9_]{1,30})/gi)) found.add(m[1].toLowerCase());
  for (const t of extra.split(/[\s,]+/)) {
    const c = t.replace(/^#/, "").toLowerCase();
    if (/^[a-z0-9_]{1,30}$/.test(c)) found.add(c);
  }
  return [...found].slice(0, 8);
}
