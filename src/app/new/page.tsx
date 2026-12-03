import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { createPost } from "../actions";
import { inputCls, ErrorMsg, IconField } from "@/components/ui";
import { Tag } from "@/components/icons";
import PhotoPicker from "@/components/PhotoPicker";

export default async function NewPost({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireUser();
  const { error } = await searchParams;
  return (
    <form action={createPost} className="max-w-md mx-auto space-y-4">
      <div className="grid grid-cols-3 items-center">
        <Link href="/" className="justify-self-start text-lg">Cancel</Link>
        <h1 className="font-serif font-semibold text-2xl text-center">Create Post</h1>
        <button className="justify-self-end bg-forest-700 text-white px-5 py-2 rounded-xl font-semibold hover:bg-forest-600">Post</button>
      </div>
      <ErrorMsg error={error} />
      <textarea
        name="body"
        required
        rows={8}
        maxLength={2000}
        placeholder="Share your harvest, methods, questions or what you've been growing…"
        className={`${inputCls} text-lg p-4`}
      />
      <PhotoPicker />
      <div>
        <label htmlFor="tags" className="block text-xs font-semibold tracking-wider text-forest-700 mb-1.5">TAGS (CROPS OR METHODS)</label>
        <IconField trailing={<Tag />}>
          <input id="tags" name="tags" placeholder="e.g. #tomatoes #fermentation" />
        </IconField>
      </div>
    </form>
  );
}
