import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { PageTitle, Table, Td, when } from "@/features/admin/components/primitives";

export default async function AdminSubscribers() {
  const session = await requireAdmin("subscribers.view");
  const provider = await getProvider();
  const subs = await provider.listSubscribers();
  // Cells are quoted and formula-leading characters neutralised so the export is safe to open in a spreadsheet.
  const cell = (v: string | boolean) => { const t = String(v).replace(/"/g, '""'); return `"${/^[=+\-@\t\r]/.test(t) ? `'${t}` : t}"`; };
  const csv = `data:text/csv;charset=utf-8,${encodeURIComponent(["email,locale,consent,created_at", ...subs.map((s) => [s.email, s.locale, s.consent, s.createdAt].map(cell).join(","))].join("\n"))}`;
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Marketing" title={`Newsletter subscribers (${subs.length})`} action={<a href={csv} download="la-edel-subscribers.csv" className="btn-outline">Export CSV</a>} />
      {subs.length === 0 ? <p className="text-sm text-stone">No subscribers yet.</p> : (
        <Table head={["Email", "Language", "Consent", "Joined"]}>
          {subs.map((s) => <tr key={s.id}><Td>{s.email}</Td><Td>{s.locale.toUpperCase()}</Td><Td>{s.consent ? "Yes" : "No"}</Td><Td className="text-xs text-stone">{when(s.createdAt)}</Td></tr>)}
        </Table>
      )}
    </AdminShell>
  );
}
