export function AnnouncementBar({ text }: { text: string }) {
  return (
    <div className="hidden bg-green text-center text-ivory md:block">
      <p className="container-edel truncate py-2 text-[11px] uppercase tracking-[0.12em] text-ivory/85 rtl:normal-case rtl:tracking-normal rtl:text-[13px]">
        {text}
      </p>
    </div>
  );
}
