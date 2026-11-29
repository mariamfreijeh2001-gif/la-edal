import { requireAdmin } from "@/lib/admin-session";
import { getProvider } from "@/lib/data/provider";
import { AdminShell } from "@/components/admin/AdminShell";
import { PageTitle } from "@/components/admin/ui";
import { SettingsForm } from "@/components/admin/SettingsForm";

export default async function AdminSettings() {
  const session = await requireAdmin();
  const provider = await getProvider();
  const settings = await provider.getSettings();
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Configuration" title="Settings" />
      <SettingsForm settings={settings} />
    </AdminShell>
  );
}
