/** Minimal renderer for the editable policy templates: "## " headings, blank-line paragraphs. */
export function RichText({ body }: { body: string }) {
  const blocks = body.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  return (
    <div className="space-y-5 text-[15px] leading-relaxed text-ink/80">
      {blocks.map((b, i) =>
        b.startsWith("## ") ? (
          <h2 key={i} className="pt-4 font-display text-xl text-green first:pt-0">{b.slice(3)}</h2>
        ) : b.startsWith("[") && b.endsWith("]") ? (
          <p key={i} className="border-s-2 border-gold/60 bg-gold/5 px-4 py-2 text-sm italic text-stone">{b}</p>
        ) : (
          <p key={i}>{b}</p>
        ),
      )}
    </div>
  );
}
