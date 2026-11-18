import type { ReactNode } from "react";
import { Suspense } from "react";
import AdminShell from "@/features/admin/components/AdminShell";
import { requireAdmin } from "@/lib/auth/server";

type AdminLayoutProps = {
  children: ReactNode;
};

export default async function AdminLayout({ children }: AdminLayoutProps) {
  await requireAdmin();
  return (
    <Suspense
      fallback={<div dir="rtl" className="min-h-screen bg-[#f7f8f5]" />}
    >
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
