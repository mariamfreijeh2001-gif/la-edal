"use client";
import { useActionState, useEffect, useRef } from "react";
import { uploadProductImage } from "@/features/admin/actions";

type State = { status: "idle" | "success" | "error"; url?: string; message?: string };

/**
 * Picks a photograph, sends it to the server (re-encoded as WebP and stored
 * in the products bucket or under public/uploads), and appends the returned
 * URL to the colourway's image list.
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
  return (
    <form action={action} className="flex flex-wrap items-center gap-2 text-xs">
      <input type="hidden" name="folder" value={folder} />
      <input ref={input} type="file" name="file" accept="image/jpeg,image/png,image/webp" className="text-xs text-stone file:me-2 file:border file:border-line file:bg-transparent file:px-3 file:py-1.5 file:text-xs file:uppercase file:tracking-[0.12em] file:text-green" required />
      <button type="submit" disabled={pending} className="btn-outline px-3 py-1.5 text-xs">{pending ? "Uploading…" : "Upload"}</button>
      {state.status === "success" && <span className="text-green">Added to the list below.</span>}
      {state.status === "error" && <span className="text-bordeaux">{state.message}</span>}
    </form>
  );
}
