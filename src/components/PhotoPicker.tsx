"use client";

import { useEffect, useState } from "react";
import { CameraLeaf } from "./icons";

/** Dashed "Add Photos" drop box. Renders a real file input named "image" so the server action receives it. */
export default function PhotoPicker() {
  const [preview, setPreview] = useState<string | null>(null);
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  return (
    <label className="block cursor-pointer border-2 border-dashed border-forest-200 bg-forest-50/60 rounded-2xl text-center py-8 px-4 text-forest-600 hover:bg-forest-50">
      <input
        name="image"
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        className="sr-only"
        onChange={(e) => {
          const f = e.target.files?.[0];
          setPreview(f ? URL.createObjectURL(f) : null);
        }}
      />
      {preview ? (
        <div className="flex flex-col items-center gap-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="Selected photo" className="rounded-xl max-h-56 object-cover" />
          <span className="text-sm">Tap to change photo</span>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-1">
          <CameraLeaf />
          <span className="font-serif font-semibold text-xl mt-1">Add Photos</span>
          <span className="text-[15px]">Show your harvest, setup or process.</span>
        </div>
      )}
    </label>
  );
}
