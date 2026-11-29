import { requireAdmin } from "@/lib/admin-session";
import { getProvider } from "@/lib/data/provider";
import { AdminShell } from "@/components/admin/AdminShell";
import { PageTitle } from "@/components/admin/ui";
import { ContentForm } from "@/components/admin/ContentForm";

export default async function AdminContent() {
  const session = await requireAdmin();
  const provider = await getProvider();
  const content = await provider.getContent();
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Website" title="Website content" />
      <ContentForm content={content} />
    </AdminShell>
  );
}
