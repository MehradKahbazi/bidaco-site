import type { ReactNode } from "react";
import { Suspense } from "react";
import AdminShell from "@/features/admin/components/AdminShell";

type AdminLayoutProps = {
  children: ReactNode;
};

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <Suspense
      fallback={
        <div
          dir="rtl"
          className="min-h-screen bg-[#f7f8f5]"
        />
      }
    >
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}