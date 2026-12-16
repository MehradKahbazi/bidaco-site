import type { ReactNode } from "react";
import { Suspense } from "react";

import AdminShell from "@/features/admin/components/AdminShell";
import { requireAdminAccess } from "@/lib/auth/server";

/**
 * Defines the properties accepted by the admin layout.
 */
type AdminLayoutProps = {
  children: ReactNode;
};

/**
 * Renders the authenticated administrative interface.
 *
 * @param props - Admin layout content.
 * @returns Authorized admin shell and child routes.
 */
async function AdminLayoutContent({ children }: AdminLayoutProps) {
  const { user, permissions } = await requireAdminAccess();

  return (
    <AdminShell role={user.role} permissions={permissions}>
      {children}
    </AdminShell>
  );
}

/**
 * Provides the shared layout for administrative routes.
 *
 * @param props - Admin layout properties.
 * @returns Admin layout with a loading fallback.
 */
export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <Suspense
      fallback={<div dir="rtl" className="min-h-screen bg-[#f7f8f5]" />}
    >
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </Suspense>
  );
}
