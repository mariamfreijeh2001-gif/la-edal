import { LoginForm } from "@/features/admin/components/LoginForm";
import { Monogram, Wordmark } from "@/components/brand/Logo";
import { isSupabaseConfigured } from "@/services/data/provider";
import { demoAdminPassword } from "@/features/admin/auth";

export default async function AdminLoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  const supabase = isSupabaseConfigured() && Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const demoHint = !supabase && !process.env.ADMIN_DEMO_PASSWORD && demoAdminPassword() ? demoAdminPassword() : null;
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="texture-linen hidden items-center justify-center bg-green text-ivory lg:flex">
        <div className="text-center"><Monogram className="mx-auto h-20 w-20 text-gold" /><Wordmark className="mx-auto mt-8 h-5 w-auto text-gold" /><p className="mt-4 text-[11px] uppercase tracking-[0.25em] text-ivory/60">Administration</p></div>
      </div>
      <div className="flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-sm">
          <Wordmark className="h-4 w-auto text-green lg:hidden" />
          <h1 className="mt-6 font-display text-2xl text-green lg:mt-0">Sign in</h1>
          <p className="mt-2 text-sm text-stone">{supabase ? "Use your administrator account." : "Demo mode: enter the demo administrator password."}</p>
          <LoginForm next={next ?? "/admin"} withEmail={supabase} />
          {demoHint && <p className="mt-6 border border-gold/50 bg-gold/10 px-4 py-3 text-xs text-green">Development default password: <code className="font-mono">{demoHint}</code>. Set ADMIN_DEMO_PASSWORD (or Supabase credentials) to change this.</p>}
        </div>
      </div>
    </div>
  );
}
