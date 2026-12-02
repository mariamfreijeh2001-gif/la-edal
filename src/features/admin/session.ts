import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { ADMIN_COOKIE, verifyAdminToken, type AdminSession } from "@/features/admin/auth";
import { can, type Permission } from "@/features/admin/permissions";
import { getProvider } from "@/services/data/provider";

/**
 * The signed-in administrator. In Supabase mode the role is re-read from the
 * database once per request, so a member removed from the team is locked out
 * before the 12-hour cookie expires.
 */
export const getAdminSession = cache(async (): Promise<AdminSession | null> => {
  const jar = await cookies();
  const session = await verifyAdminToken(jar.get(ADMIN_COOKIE)?.value);
  if (!session) return null;
  if (session.mode === "supabase") {
    const role = await (await getProvider()).getAdminRole(session.sub);
    if (!role) return null;
    return { ...session, role };
  }
  return session;
});

/** Redirects to the login page without a session, and to the dashboard without the permission. */
export async function requireAdmin(permission?: Permission): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  if (permission && !can(session.role, permission)) redirect("/admin?denied=1");
  return session;
}

/** For server actions: throws instead of redirecting, so the caller can return a message. */
export async function requirePermission(permission: Permission): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  if (!can(session.role, permission)) throw new Error("You do not have permission for this action.");
  return session;
}
