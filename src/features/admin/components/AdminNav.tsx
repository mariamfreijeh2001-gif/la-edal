"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { can, type Permission } from "@/features/admin/permissions";
import type { AdminRole } from "@/types/index";

/** The sidebar, in the order a shop runs: what needs doing, then the catalogue, then the people, then the setup. */
const items: Array<[string, string, Permission]> = [
  ["/admin", "Dashboard", "dashboard.view"],
  ["/admin/orders", "Orders", "orders.view"],
  ["/admin/products", "Products", "products.view"],
  ["/admin/inventory", "Inventory", "inventory.view"],
  ["/admin/catalogue", "Categories & collections", "products.view"],
  ["/admin/customers", "Customers", "customers.view"],
  ["/admin/enquiries", "Enquiries", "enquiries.view"],
  ["/admin/discounts", "Discounts", "discounts.manage"],
  ["/admin/content", "Website content", "content.edit"],
  ["/admin/reports", "Reports", "reports.view"],
  ["/admin/subscribers", "Newsletter", "subscribers.view"],
  ["/admin/settings", "Settings", "settings.edit"],
  ["/admin/team", "Team", "team.manage"],
  ["/admin/audit", "Audit log", "audit.view"],
];

export function AdminNav({ compact = false, role }: { compact?: boolean; role: AdminRole }) {
  const pathname = usePathname();
  const visible = items.filter(([, , p]) => can(role, p));
  const active = (to: string) => (to === "/admin" ? pathname === "/admin" : pathname.startsWith(to));
  if (compact) {
    return (
      <select aria-label="Navigate" value={visible.find(([to]) => active(to))?.[0] ?? "/admin"} onChange={(e) => (window.location.href = e.target.value)} className="border border-line bg-transparent px-3 py-2 text-xs uppercase tracking-[0.15em] text-green">
        {visible.map(([to, label]) => <option key={to} value={to}>{label}</option>)}
      </select>
    );
  }
  return (
    <nav className="flex-1 overflow-y-auto px-4 py-6">
      <ul className="space-y-1">
        {visible.map(([to, label]) => (
          <li key={to}>
            <Link href={to} className={cn("block border-s-2 px-4 py-2 text-[12px] uppercase tracking-[0.14em] transition-colors", active(to) ? "border-gold bg-green-deep/60 text-gold-soft" : "border-transparent text-ivory/75 hover:text-ivory")}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
