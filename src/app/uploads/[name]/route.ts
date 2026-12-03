import { readFile } from "fs/promises";
import path from "path";
import { UPLOAD_DIR, MIME_BY_EXT } from "@/lib/uploads";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  // Only plain file names we generated: uuid + known image extension. Blocks path traversal.
  const type = MIME_BY_EXT[path.extname(name).toLowerCase()];
  if (!type || name !== path.basename(name) || !/^[a-zA-Z0-9-]+\.[a-z]+$/.test(name)) {
    return new Response("Not found", { status: 404 });
  }
  try {
    const data = await readFile(path.join(UPLOAD_DIR, name));
    return new Response(new Uint8Array(data), {
      headers: { "Content-Type": type, "Cache-Control": "public, max-age=31536000, immutable" },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
