import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { PageTitle } from "@/features/admin/components/primitives";
import { SettingsForm } from "@/features/admin/components/SettingsForm";

export default async function AdminSettings() {
  const session = await requireAdmin("settings.edit");
  const provider = await getProvider();
  const settings = await provider.getSettings();
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Configuration" title="Settings" />
      <SettingsForm settings={settings} />
    </AdminShell>
  );
}
