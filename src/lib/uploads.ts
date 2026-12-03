import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { randomUUID } from "crypto";

export const UPLOAD_DIR = path.join(process.cwd(), "uploads");
const TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
};
export const MIME_BY_EXT: Record<string, string> = Object.fromEntries(
  Object.entries(TYPES).map(([m, e]) => [e, m]),
);

/** Saves an uploaded image; returns the stored file name, null if none, throws on invalid. */
export async function saveImage(file: FormDataEntryValue | null): Promise<string | null> {
  if (!file || typeof file === "string" || file.size === 0) return null;
  const ext = TYPES[file.type];
  if (!ext) throw new Error("Images must be JPEG, PNG, WebP or GIF.");
  if (file.size > 5 * 1024 * 1024) throw new Error("Images must be under 5 MB.");
  await mkdir(UPLOAD_DIR, { recursive: true });
  const name = randomUUID() + ext;
  await writeFile(path.join(UPLOAD_DIR, name), Buffer.from(await file.arrayBuffer()));
  return name;
}
