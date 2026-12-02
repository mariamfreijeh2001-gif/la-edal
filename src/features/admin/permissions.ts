import type { AdminRole } from "@/types/index";

/**
 * What each role may do. "owner" runs the business and the team, "admin"
 * runs the shop, "staff" handles the day's orders, customers and enquiries.
 * Pages and actions ask for one permission; the matrix is the single source.
 */
export const PERMISSIONS = [
  "dashboard.view",
  "products.view", "products.edit",
  "inventory.view", "inventory.adjust",
  "orders.view", "orders.update", "orders.export",
  "customers.view",
  "enquiries.view", "enquiries.update",
  "subscribers.view", "subscribers.export",
  "discounts.manage",
  "content.edit",
  "reports.view",
  "settings.edit",
  "team.manage",
  "audit.view",
] as const;
export type Permission = (typeof PERMISSIONS)[number];

const STAFF: Permission[] = ["dashboard.view", "products.view", "inventory.view", "inventory.adjust", "orders.view", "orders.update", "customers.view", "enquiries.view", "enquiries.update", "subscribers.view"];
const ADMIN: Permission[] = [...STAFF, "products.edit", "orders.export", "subscribers.export", "discounts.manage", "content.edit", "reports.view", "settings.edit", "audit.view"];
const OWNER: Permission[] = [...ADMIN, "team.manage"];

export const ROLE_PERMISSIONS: Record<AdminRole, ReadonlySet<Permission>> = {
  owner: new Set(OWNER),
  admin: new Set(ADMIN),
  staff: new Set(STAFF),
};

export const ROLE_LABELS: Record<AdminRole, string> = { owner: "Owner", admin: "Administrator", staff: "Staff" };

export function can(role: AdminRole | undefined | null, permission: Permission) {
  return role ? ROLE_PERMISSIONS[role].has(permission) : false;
}

export function isAdminRole(value: unknown): value is AdminRole {
  return value === "owner" || value === "admin" || value === "staff";
}
