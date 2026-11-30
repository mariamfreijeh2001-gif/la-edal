import { NextResponse } from "next/server";
import { getProvider } from "@/services/data/provider";

/** Lightweight product lookup by slugs — used by "recently viewed" and the wishlist page. */
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slugs = (searchParams.get("slugs") ?? "").split(",").filter(Boolean).slice(0, 24);
  const ids = (searchParams.get("ids") ?? "").split(",").filter(Boolean).slice(0, 48);
  const provider = await getProvider();
  const all = await provider.listProducts();
  const list = all.filter((p) => slugs.includes(p.slug) || ids.includes(p.id));
  const order = slugs.length ? slugs : ids;
  list.sort((a, b) => order.indexOf(slugs.length ? a.slug : a.id) - order.indexOf(slugs.length ? b.slug : b.id));
  return NextResponse.json(list, { headers: { "Cache-Control": "no-store" } });
}
