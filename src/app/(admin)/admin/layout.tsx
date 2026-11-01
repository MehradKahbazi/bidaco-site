import type { ReactNode } from "react";

type AdminLayoutProps = {
  children: ReactNode;
};

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div dir="rtl" className="min-h-screen bg-[#f5f6f2] text-[#26352d]">
      <div className="flex min-h-screen">
        {/* Sidebar پنل مدیریت */}
        <aside className="hidden w-64 shrink-0 border-l border-[#e4e8e1] bg-white lg:block">
          <div className="border-b border-[#eae9e3] px-6 py-5">
            <p className="text-lg font-bold text-[#123f35]">کاغذفا</p>
            <p className="mt-1 text-xs text-[#777970]">پنل مدیریت</p>
          </div>

          <nav className="space-y-1 p-4">
            <a
              href="/admin"
              className="block rounded-xl px-4 py-3 text-sm font-medium transition hover:bg-[#edf4e9] hover:text-[#123f35]"
            >
              داشبورد
            </a>

            <a
              href="/admin/products"
              className="block rounded-xl px-4 py-3 text-sm font-medium transition hover:bg-[#edf4e9] hover:text-[#123f35]"
            >
              محصولات
            </a>

            <a
              href="/admin/orders"
              className="block rounded-xl px-4 py-3 text-sm font-medium transition hover:bg-[#edf4e9] hover:text-[#123f35]"
            >
              سفارش‌ها
            </a>
          </nav>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Admin Header */}
          <header className="flex h-16 items-center justify-between border-b border-[#e4e8e1] bg-white px-4 sm:px-6">
            <h1 className="text-base font-semibold text-[#123f35]">
              مدیریت فروشگاه
            </h1>

             {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <a
              href="/"
              className="text-sm text-[#62675f] transition hover:text-[#123f35]"
            >
              مشاهده فروشگاه
            </a>
          </header>

          {/* Admin Content */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}
