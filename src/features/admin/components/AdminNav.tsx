"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const items = [
  ["/admin", "Dashboard"], ["/admin/products", "Products"], ["/admin/orders", "Orders"], ["/admin/customers", "Customers"],
  ["/admin/content", "Website content"], ["/admin/enquiries", "Enquiries"], ["/admin/subscribers", "Newsletter"], ["/admin/settings", "Settings"],
];

export function AdminNav({ compact = false }: { compact?: boolean }) {
  const pathname = usePathname();
  const active = (to: string) => (to === "/admin" ? pathname === "/admin" : pathname.startsWith(to));
  if (compact) {
    return (
      <select aria-label="Navigate" value={items.find(([to]) => active(to))?.[0] ?? "/admin"} onChange={(e) => (window.location.href = e.target.value)} className="border border-line bg-transparent px-3 py-2 text-xs uppercase tracking-[0.15em] text-green">
        {items.map(([to, label]) => <option key={to} value={to}>{label}</option>)}
      </select>
    );
  }
  return (
    <nav className="flex-1 px-4 py-6">
      <ul className="space-y-1">
        {items.map(([to, label]) => (
          <li key={to}>
            <Link href={to} className={cn("block border-s-2 px-4 py-2.5 text-[12px] uppercase tracking-[0.16em] transition-colors", active(to) ? "border-gold bg-green-deep/60 text-gold-soft" : "border-transparent text-ivory/75 hover:text-ivory")}>{label}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
