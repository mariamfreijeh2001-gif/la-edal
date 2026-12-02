import { NextResponse, type NextRequest } from "next/server";
import { getAdminSession } from "@/features/admin/session";
import { can } from "@/features/admin/permissions";
import { getProvider } from "@/services/data/provider";
import { ordersToCsv } from "@/services/data/reporting";
import { ORDER_STATUSES, type OrderStatus, type PaymentStatus } from "@/types/index";

/** Orders as CSV for a spreadsheet, with the same filters as the orders page. */
export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session || !can(session.role, "orders.export")) return new NextResponse("Forbidden", { status: 403 });
  const p = req.nextUrl.searchParams;
  const status = p.get("status") ?? "all";
  const orders = await (await getProvider()).listOrders({
    status: (ORDER_STATUSES as readonly string[]).includes(status) ? (status as OrderStatus) : "all",
    query: p.get("q") || undefined, paymentStatus: (p.get("pay") || undefined) as PaymentStatus | undefined,
    includeTest: p.get("test") === "hide" ? false : undefined, from: p.get("from") || undefined, to: p.get("to") || undefined,
  });
  await (await getProvider()).logAudit({ actorId: session.sub, actorName: session.name, action: "orders.export", entityType: "orders", entityId: "csv", summary: `Exported ${orders.length} orders`, data: null });
  return new NextResponse("﻿" + ordersToCsv(orders), { headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="la-edel-orders-${new Date().toISOString().slice(0, 10)}.csv"` } });
}
