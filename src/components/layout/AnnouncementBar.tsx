export function AnnouncementBar({ text }: { text: string }) {
  return (
    <div className="bg-green text-center text-ivory">
      <p className="container-edel truncate py-2 text-[10px] uppercase tracking-[0.14em] text-gold-soft rtl:normal-case rtl:tracking-normal rtl:text-[13px] sm:text-[11px] sm:tracking-[0.2em]">
        {text}
      </p>
    </div>
  );
}
