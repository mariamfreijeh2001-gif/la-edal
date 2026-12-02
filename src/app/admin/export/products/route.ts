import { NextResponse } from "next/server";
import { getAdminSession } from "@/features/admin/session";
import { can } from "@/features/admin/permissions";
import { getProvider } from "@/services/data/provider";
import { productsToCsv } from "@/services/data/reporting";

/** Every product and variant with its stock, as CSV. */
export async function GET() {
  const session = await getAdminSession();
  if (!session || !can(session.role, "products.view")) return new NextResponse("Forbidden", { status: 403 });
  const products = await (await getProvider()).listProducts({ includeInactive: true });
  return new NextResponse("﻿" + productsToCsv(products), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="la-edel-products-${new Date().toISOString().slice(0, 10)}.csv"` } });
}
