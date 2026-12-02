import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { PageTitle } from "@/features/admin/components/primitives";
import { ProductForm } from "@/features/admin/components/ProductForm";

export default async function NewProduct() {
  const session = await requireAdmin("products.edit");
  const provider = await getProvider();
  const categories = (await provider.listCategories(true)).filter((c) => c.kind === "dresses");
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Catalogue" title="New product" />
      <ProductForm product={null} categories={categories} canUpload />
    </AdminShell>
  );
}
