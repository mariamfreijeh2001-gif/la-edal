import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { Badge, PageTitle, when } from "@/features/admin/components/primitives";
import { setEnquiryStatus } from "@/features/admin/actions";

export default async function AdminEnquiries() {
  const session = await requireAdmin("enquiries.view");
  const provider = await getProvider();
  const enquiries = await provider.listEnquiries();
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Customer care" title="Contact enquiries" />
      {enquiries.length === 0 ? <p className="text-sm text-stone">No enquiries yet.</p> : (
        <ul className="space-y-4">
          {enquiries.map((e) => (
            <li key={e.id} className="border border-line bg-white/60 p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg text-green">{e.subject}</p>
                  <p className="text-xs text-stone">{e.fullName} · {e.email} · {e.phone}{e.orderNumber ? ` · Order ${e.orderNumber}` : ""} · {e.locale.toUpperCase()} · {when(e.createdAt)}</p>
                </div>
                <form action={setEnquiryStatus} className="flex items-center gap-2">
                  <input type="hidden" name="id" value={e.id} />
                  <Badge tone={e.status === "new" ? "bordeaux" : e.status === "closed" ? "neutral" : "green"}>{e.status}</Badge>
                  <select name="status" defaultValue={e.status} className="border border-line bg-transparent px-2 py-1 text-xs">{["new", "read", "replied", "closed"].map((s) => <option key={s}>{s}</option>)}</select>
                  <button className="text-xs text-green underline-offset-4 hover:underline">Update</button>
                </form>
              </div>
              <p className={`mt-4 whitespace-pre-wrap text-sm text-ink/80 ${e.locale === "ar" ? "font-arabic text-right" : ""}`} dir={e.locale === "ar" ? "rtl" : "ltr"}>{e.message}</p>
            </li>
          ))}
        </ul>
      )}
    </AdminShell>
  );
}
