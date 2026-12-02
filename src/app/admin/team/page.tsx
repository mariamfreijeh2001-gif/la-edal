import { requireAdmin } from "@/features/admin/session";
import { getProvider, isSupabaseConfigured } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { AdminForm } from "@/features/admin/components/AdminForm";
import { Badge, Card, Input, PageTitle, Table, Td, when } from "@/features/admin/components/primitives";
import { inviteTeamMember, setTeamRole } from "@/features/admin/actions";
import { ROLE_LABELS, ROLE_PERMISSIONS } from "@/features/admin/permissions";
import type { AdminRole } from "@/types/index";

export default async function AdminTeam() {
  const session = await requireAdmin("team.manage");
  const provider = await getProvider();
  const team = await provider.listTeam();
  const roles: AdminRole[] = ["owner", "admin", "staff"];
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Administration" title="Team" />
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <div className="space-y-6">
          <Table head={["Name", "Email", "Role", "Since", ""]}>
            {team.map((m) => (
              <tr key={m.id}>
                <Td className="text-green">{m.fullName || "—"}{m.id === session.sub && <Badge tone="gold">you</Badge>}</Td>
                <Td>{m.email}</Td>
                <Td><Badge tone={m.role === "owner" ? "gold" : m.role === "admin" ? "green" : "neutral"}>{ROLE_LABELS[m.role]}</Badge></Td>
                <Td className="text-xs text-stone">{when(m.createdAt)}</Td>
                <Td>
                  {isSupabaseConfigured() && m.id !== session.sub && (
                    <form action={setTeamRole} className="flex items-center gap-2">
                      <input type="hidden" name="id" value={m.id} />
                      <select name="role" defaultValue={m.role} className="field w-36 py-1.5 text-xs">{roles.map((r) => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}<option value="customer">Remove from team</option></select>
                      <button className="btn-outline px-3 py-1.5 text-xs">Apply</button>
                    </form>
                  )}
                </Td>
              </tr>
            ))}
          </Table>
          <Card title="What each role can do">
            <div className="grid gap-4 text-xs sm:grid-cols-3">
              {roles.map((r) => <div key={r}><p className="mb-2 font-display text-sm text-green">{ROLE_LABELS[r]}</p><ul className="space-y-0.5 text-stone">{Array.from(ROLE_PERMISSIONS[r]).map((p) => <li key={p}>{p}</li>)}</ul></div>)}
            </div>
          </Card>
        </div>
        <Card title="Invite a team member">
          {isSupabaseConfigured() ? (
            <AdminForm action={inviteTeamMember} submitLabel="Send invitation" resetOnSuccess>
              <div className="space-y-4">
                <Input label="Full name" name="fullName" required />
                <Input label="Email" name="email" type="email" required hint="They receive an email from Supabase to set a password, then sign in at /admin/login" />
                <div><label className="field-label" htmlFor="role">Role</label><select id="role" name="role" defaultValue="staff" className="field">{roles.map((r) => <option key={r} value={r}>{ROLE_LABELS[r]}</option>)}</select></div>
              </div>
            </AdminForm>
          ) : (
            <p className="text-sm text-stone">Team accounts live in Supabase Auth. In demo mode there is one owner, signed in with the demo password. Connect Supabase (NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY) to invite the team.</p>
          )}
        </Card>
      </div>
    </AdminShell>
  );
}
