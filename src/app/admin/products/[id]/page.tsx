import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/features/admin/session";
import { getProvider } from "@/services/data/provider";
import { AdminShell } from "@/features/admin/components/AdminShell";
import { PageTitle } from "@/features/admin/components/primitives";
import { ProductForm } from "@/features/admin/components/ProductForm";

export default async function EditProduct({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ saved?: string }> }) {
  const session = await requireAdmin("products.edit");
  const { id } = await params;
  const { saved } = await searchParams;
  const provider = await getProvider();
  const product = await provider.getProductById(id);
  if (!product) notFound();
  const categories = (await provider.listCategories(true)).filter((c) => c.kind === "dresses");
  return (
    <AdminShell session={session} providerName={provider.name}>
      <PageTitle eyebrow="Catalogue" title={product.name.en} action={<Link href={`/en/products/${product.slug}`} target="_blank" className="btn-outline">View on storefront</Link>} />
      <ProductForm product={product} categories={categories} saved={saved === "1"} canUpload />
    </AdminShell>
  );
}
