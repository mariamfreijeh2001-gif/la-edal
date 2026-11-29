import { requireAdmin } from "@/lib/admin-session";
import { getProvider } from "@/lib/data/provider";
import { AdminShell } from "@/components/admin/AdminShell";
import { PageTitle } from "@/components/admin/ui";
import { ProductForm } from "@/components/admin/ProductForm";

export default async function NewProduct() {
  const session = await requireAdmin();
  const provider = await getProvider();
  const categories = (await provider.listCategories()).filter((c) => c.kind === "dresses");
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Catalogue" title="New product" />
      <ProductForm product={null} categories={categories} />
    </AdminShell>
  );
}
