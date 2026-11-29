export function AnnouncementBar({ text }: { text: string }) {
  return (
    <div className="bg-green text-center text-ivory">
      <p className="container-edel py-2 text-[10px] uppercase tracking-[0.14em] sm:text-[11px] sm:tracking-[0.2em] text-gold-soft [dir=rtl]_&:tracking-normal [dir=rtl]_&:text-[13px]">
        {text}
      </p>
    </div>
  );
}
