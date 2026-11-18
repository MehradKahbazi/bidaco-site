import type { ReactNode } from "react";
import { Suspense } from "react";

import AdminShell from "@/features/admin/components/AdminShell";
import { requireAdmin } from "@/lib/auth/server";

/**
 * Defines the properties accepted by the admin layout.
 */
type AdminLayoutProps = {
  children: ReactNode;
};

/**
 * Renders the authenticated admin interface.
 *
 * @remarks
 * Authentication reads request-time cookies, so this async component
 * must be rendered inside a Suspense boundary.
 *
 * @param props - Admin layout content.
 * @returns The authenticated admin shell and its child routes.
 */
async function AdminLayoutContent({ children }: AdminLayoutProps) {
  await requireAdmin();

  return <AdminShell>{children}</AdminShell>;
}

/**
 * Provides the shared layout for admin routes.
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
