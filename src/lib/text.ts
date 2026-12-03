/** Splits a post body into a headline and a short description (trailing #tags are dropped). */
export function parts(body: string): { title: string; rest: string } {
  const t = body.replace(/(\s*#[a-z0-9_]+)+\s*$/i, "").trim();
  const nl = t.indexOf("\n");
  let title: string;
  let rest: string;
  const m = t.match(/^(.{1,80}?[.!?])(\s+|$)([\s\S]*)$/);
  if (nl > 0 && nl <= 80) {
    title = t.slice(0, nl);
    rest = t.slice(nl + 1);
  } else if (m) {
    title = m[1];
    rest = m[3];
  } else if (t.length <= 80) {
    title = t;
    rest = "";
  } else {
    title = t.slice(0, 60).trim() + "…";
    rest = t.slice(60);
  }
  return { title: title.replace(/\.$/, "").trim(), rest: rest.trim() };
}

/** "2 days ago" style label. */
export function ago(date: Date): string {
  const m = Math.round((Date.now() - date.getTime()) / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return h === 1 ? "1 hour ago" : `${h} hours ago`;
  const d = Math.round(h / 24);
  if (d < 7) return d === 1 ? "1 day ago" : `${d} days ago`;
  if (d < 60) {
    const w = Math.round(d / 7);
    return w === 1 ? "1 week ago" : `${w} weeks ago`;
  }
  return `${Math.round(d / 30)} months ago`;
}
