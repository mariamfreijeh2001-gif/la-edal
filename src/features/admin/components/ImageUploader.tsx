"use client";
import { startTransition, useActionState, useEffect, useRef } from "react";
import { uploadProductImage } from "@/features/admin/actions";

type State = { status: "idle" | "success" | "error"; url?: string; message?: string };

/**
 * Picks a photograph, sends it to the server (re-encoded as WebP and stored
 * in the products bucket or under public/uploads), and appends the returned
 * URL to the colourway's image list. It sits inside the product form, so it is
 * a button action rather than a nested form; the file input carries no name
 * and never travels with the product itself.
 */
export function ImageUploader({ folder, targetName }: { folder: string; targetName: string }) {
  const [state, action, pending] = useActionState<State, FormData>(uploadProductImage, { status: "idle" });
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (state.status === "success" && state.url) {
      const area = document.querySelector<HTMLTextAreaElement>(`textarea[name="${targetName}"]`);
      if (area) area.value = (area.value.trim() ? area.value.trim() + "\n" : "") + state.url;
      if (input.current) input.current.value = "";
    }
  }, [state, targetName]);
  const upload = () => {
    const file = input.current?.files?.[0];
    if (!file) return;
    const fd = new FormData();
    fd.set("file", file);
    fd.set("folder", folder);
    startTransition(() => action(fd));
  };
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <input ref={input} type="file" accept="image/jpeg,image/png,image/webp" aria-label="Photograph to upload" className="text-xs text-stone file:me-2 file:border file:border-line file:bg-transparent file:px-3 file:py-1.5 file:text-xs file:uppercase file:tracking-[0.12em] file:text-green" />
      <button type="button" onClick={upload} disabled={pending} className="btn-outline px-3 py-1.5 text-xs">{pending ? "Uploading…" : "Upload"}</button>
      {state.status === "success" && <span className="text-green">Added to the list below.</span>}
      {state.status === "error" && <span className="text-bordeaux">{state.message}</span>}
    </div>
  );
}
