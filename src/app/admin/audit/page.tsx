import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { Badge, PageTitle, Table, Td, when } from "@/features/admin/components/primitives";

/** Who changed what, newest first. Written by every admin action; never edited. */
export default async function AdminAudit() {
  const session = await requireAdmin("audit.view");
  const provider = await getProvider();
  const [entries, notifications] = await Promise.all([provider.listAudit(300), provider.listNotifications({ limit: 100 })]);
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Administration" title="Audit log" />
      <Table head={["When", "Who", "Action", "What"]}>
        {entries.map((e) => (
          <tr key={e.id}>
            <Td className="text-xs text-stone">{when(e.createdAt)}</Td>
            <Td className="text-xs">{e.actorName}</Td>
            <Td><Badge>{e.action}</Badge></Td>
            <Td>{e.summary} <span className="font-latin text-xs text-stone">{e.entityType} {e.entityId}</span></Td>
          </tr>
        ))}
        {entries.length === 0 && <tr><Td colSpan={4} className="text-stone">Nothing recorded yet.</Td></tr>}
      </Table>
      <h2 className="mb-4 mt-10 font-display text-lg text-green">Emails</h2>
      <Table head={["When", "Kind", "To", "Subject", "Status"]}>
        {notifications.map((n) => (
          <tr key={n.id}>
            <Td className="text-xs text-stone">{when(n.createdAt)}</Td>
            <Td className="text-xs">{n.kind}</Td>
            <Td className="text-xs">{n.to}</Td>
            <Td className="text-xs">{n.subject}{n.error && <span className="block text-bordeaux">{n.error}</span>}</Td>
            <Td><Badge tone={n.status === "sent" ? "green" : n.status === "failed" ? "bordeaux" : "neutral"}>{n.status}</Badge></Td>
          </tr>
        ))}
        {notifications.length === 0 && <tr><Td colSpan={5} className="text-stone">No emails attempted yet.</Td></tr>}
      </Table>
    </AdminShell>
  );
}
