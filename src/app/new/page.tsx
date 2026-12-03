import { requireUser } from "@/lib/auth";
import { createPost } from "../actions";
import { inputCls, btnCls, ErrorMsg } from "@/components/ui";

export default async function NewPost({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireUser();
  const { error } = await searchParams;
  return (
    <form action={createPost} className="space-y-3">
      <h1 className="text-xl font-bold">New post</h1>
      <ErrorMsg error={error} />
      <textarea name="body" required rows={5} maxLength={2000} placeholder="What are you growing or preserving? Use #tags in the text." className={inputCls} />
      <input name="tags" placeholder="More tags, e.g. tomatoes, fermentation" className={inputCls} />
      <input name="image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="text-sm" />
      <div><button className={btnCls}>Post</button></div>
    </form>
  );
}
