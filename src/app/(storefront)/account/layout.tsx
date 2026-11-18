import { Suspense, type ReactNode } from "react";
import AccountSidebar from "@/features/account/components/AccountSidebar";
import { requireAuthUser } from "@/lib/auth/server";

type AccountLayoutProps = {
  children: ReactNode;
};

export default async function AccountLayout({ children }: AccountLayoutProps) {
  await requireAuthUser();
  return (
    <main className="min-h-[70vh] bg-[#fffefb]">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-7">
          <p className="text-sm text-gray-500">خانه / حساب کاربری</p>
          <h1 className="mt-2 text-2xl font-bold text-[#123f35] sm:text-3xl">
            حساب کاربری من
          </h1>
        </div>

        <div className="grid items-start gap-5 md:grid-cols-[230px_minmax(0,1fr)] md:grid-rows-1 lg:gap-7">
          <section className="min-w-0 md:order-2">{children}</section>
          <div className="md:order-1">
            <Suspense
              fallback={
                <div className="h-64 animate-pulse rounded-2xl bg-[#edf4e9]" />
              }
            >
              <AccountSidebar />
            </Suspense>
          </div>
        </div>
      </div>
    </main>
  );
}
