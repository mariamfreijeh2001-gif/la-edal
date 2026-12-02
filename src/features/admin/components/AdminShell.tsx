import Link from "next/link";
import { Wordmark, Monogram } from "@/components/brand/Logo";
import { adminLogout } from "@/features/admin/actions";
import type { AdminSession } from "@/features/admin/auth";
import { AdminNav } from "@/features/admin/components/AdminNav";
import { ROLE_LABELS } from "@/features/admin/permissions";

export function AdminShell({ session, providerName, children }: { session: AdminSession; providerName: string; children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen">
      <aside className="hidden w-64 shrink-0 flex-col bg-green text-ivory lg:flex">
        <div className="flex h-20 items-center gap-3 border-b border-gold/30 px-6">
          <Monogram className="h-8 w-8 text-gold" />
          <div><Wordmark className="h-3 w-auto text-gold" /><p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-ivory/60">Administration</p></div>
        </div>
        <AdminNav role={session.role} />
        <div className="mt-auto border-t border-gold/30 p-6 text-xs text-ivory/70">
          <p className="truncate text-ivory">{session.name}</p>
          <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-gold-soft">{ROLE_LABELS[session.role]}</p>
          <p className="mt-1">Data: <span className="text-gold-soft">{providerName === "supabase" ? "Supabase" : "Demo (local JSON)"}</span></p>
          <form action={adminLogout}><button type="submit" className="mt-4 text-[11px] uppercase tracking-[0.18em] text-gold-soft hover:text-gold">Sign out</button></form>
        </div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-line bg-white/60 px-5 lg:hidden">
          <Link href="/admin" className="text-green"><Wordmark className="h-3.5 w-auto" /></Link>
          <AdminNav compact role={session.role} />
        </header>
        <main className="flex-1 px-5 py-8 lg:px-10 lg:py-10">{children}</main>
      </div>
    </div>
  );
}
