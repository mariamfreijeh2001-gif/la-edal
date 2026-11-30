import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { PageTitle } from "@/features/admin/components/primitives";
import { ContentForm } from "@/features/admin/components/ContentForm";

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
