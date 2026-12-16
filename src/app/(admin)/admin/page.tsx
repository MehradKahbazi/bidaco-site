import Link from "next/link";
import {
  ShoppingBag,
  Package,
  Users,
  Wallet,
  ArrowUpLeft,
  ArrowDownLeft,
  Clock3,
  CheckCircle2,
  Truck,
  AlertCircle,
} from "lucide-react";
import { requireAdmin } from "@/lib/auth/server";

const stats = [
  {
    title: "فروش امروز",
    value: "۱۲,۸۵۰,۰۰۰",
    unit: "تومان",
    change: "+۱۲.۵٪",
    positive: true,
    icon: Wallet,
  },
  {
    title: "سفارش‌های امروز",
    value: "۳۸",
    unit: "سفارش",
    change: "+۸.۲٪",
    positive: true,
    icon: ShoppingBag,
  },
  {
    title: "محصولات فعال",
    value: "۲۴۶",
    unit: "محصول",
    change: "+۴ محصول",
    positive: true,
    icon: Package,
  },
  {
    title: "مشتریان",
    value: "۱,۸۴۲",
    unit: "نفر",
    change: "+۵.۴٪",
    positive: true,
    icon: Users,
  },
];

const recentOrders = [
  {
    id: "BD-1024",
    customer: "علی محمدی",
    date: "۱۴۰۵/۰۸/۱۱",
    amount: "۲,۴۵۰,۰۰۰",
    status: "در حال پردازش",
    statusType: "processing",
  },
  {
    id: "BD-1023",
    customer: "سارا احمدی",
    date: "۱۴۰۵/۰۸/۱۱",
    amount: "۱,۸۲۰,۰۰۰",
    status: "ارسال شده",
    statusType: "shipped",
  },
  {
    id: "BD-1022",
    customer: "محمد رضایی",
    date: "۱۴۰۵/۰۸/۱۰",
    amount: "۳,۶۰۰,۰۰۰",
    status: "تحویل شده",
    statusType: "delivered",
  },
  {
    id: "BD-1021",
    customer: "مریم کریمی",
    date: "۱۴۰۵/۰۸/۱۰",
    amount: "۹۸۰,۰۰۰",
    status: "در انتظار پرداخت",
    statusType: "pending",
  },
];

const statusStyles: Record<string, string> = {
  processing: "bg-amber-50 text-amber-700",
  shipped: "bg-blue-50 text-blue-700",
  delivered: "bg-green-50 text-green-700",
  pending: "bg-gray-100 text-gray-600",
};

const quickActions = [
  {
    title: "افزودن محصول",
    description: "ثبت محصول جدید در فروشگاه",
    href: "/admin/products/new",
    icon: Package,
  },
  {
    title: "مشاهده سفارش‌ها",
    description: "بررسی و مدیریت سفارش‌ها",
    href: "/admin/orders",
    icon: ShoppingBag,
  },
  {
    title: "مدیریت مقالات",
    description: "افزودن یا ویرایش مطالب وبلاگ",
    href: "/admin/blog",
    icon: Clock3,
  },
];

export default async function AdminDashboardPage() {
  await requireAdmin();
  return (
    <div className="mx-auto max-w-[1600px] space-y-7">
      {/* Page heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-black text-[#123f35] sm:text-2xl">
            داشبورد
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            به پنل مدیریت بیداکو خوش آمدید.
          </p>
        </div>

        <span className="w-fit rounded-lg bg-white px-3 py-2 text-xs text-gray-500 ring-1 ring-[#eae9e3]">
          شنبه، ۲ آبان ۱۴۰۵
        </span>
      </div>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="min-w-0 rounded-2xl border border-[#eae9e3] bg-white p-5"
            >
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-gray-500">{stat.title}</p>

                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#edf4e9] text-[#456b50]">
                  <Icon size={20} />
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-baseline gap-2">
                <span className="text-2xl font-black tabular-nums text-[#123f35]">
                  {stat.value}
                </span>
                <span className="text-xs text-gray-400">{stat.unit}</span>
              </div>

              <div className="mt-4 flex items-center gap-1 text-xs text-green-700">
                {stat.positive ? (
                  <ArrowUpLeft size={15} />
                ) : (
                  <ArrowDownLeft size={15} />
                )}
                <span>{stat.change}</span>
                <span className="text-gray-400">نسبت به دوره قبل</span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Quick actions */}
      <section>
        <h2 className="mb-4 text-base font-bold text-[#123f35]">دسترسی سریع</h2>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link
                key={action.title}
                href={action.href}
                className="group flex min-w-0 items-center gap-4 rounded-2xl border border-[#eae9e3] bg-white p-4 transition hover:border-[#cbd9c7] hover:bg-[#fbfcf9]"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#edf4e9] text-[#456b50] transition group-hover:bg-[#123f35] group-hover:text-white">
                  <Icon size={21} />
                </span>

                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-[#123f35]">
                    {action.title}
                  </span>
                  <span className="mt-1 block text-xs leading-6 text-gray-400">
                    {action.description}
                  </span>
                </span>

                <ArrowUpLeft
                  size={17}
                  className="shrink-0 text-gray-400 transition group-hover:text-[#123f35]"
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent orders */}
      <section className="overflow-hidden rounded-2xl border border-[#eae9e3] bg-white">
        <div className="flex items-center justify-between gap-3 border-b border-[#eae9e3] p-4 sm:p-5">
          <div>
            <h2 className="font-bold text-[#123f35]">آخرین سفارش‌ها</h2>
            <p className="mt-1 text-xs text-gray-400">
              آخرین سفارش‌های ثبت‌شده در فروشگاه
            </p>
          </div>

          <Link
            href="/admin/orders"
            className="shrink-0 text-xs font-bold text-[#456b50] transition hover:text-[#123f35]"
          >
            مشاهده همه
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-right text-sm">
            <thead className="bg-[#fafbf8] text-xs text-gray-500">
              <tr>
                <th className="px-5 py-4 font-medium">شماره سفارش</th>
                <th className="px-5 py-4 font-medium">مشتری</th>
                <th className="px-5 py-4 font-medium">تاریخ</th>
                <th className="px-5 py-4 font-medium">مبلغ</th>
                <th className="px-5 py-4 font-medium">وضعیت</th>
                <th className="px-5 py-4 font-medium">جزئیات</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#f0f0eb]">
              {recentOrders.map((order) => (
                <tr key={order.id} className="transition hover:bg-[#fafbf8]">
                  <td className="whitespace-nowrap px-5 py-4 font-semibold text-[#123f35]">
                    {order.id}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-gray-600">
                    {order.customer}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                    {order.date}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4 font-semibold text-gray-700">
                    {order.amount} تومان
                  </td>
                  <td className="whitespace-nowrap px-5 py-4">
                    <span
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-medium ${statusStyles[order.statusType]}`}
                    >
                      {order.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="font-semibold text-[#456b50] hover:text-[#123f35]"
                    >
                      مشاهده
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Notice */}
      <section className="flex items-start gap-3 rounded-2xl border border-[#eae9e3] bg-white p-4 sm:p-5">
        <span className="mt-0.5 text-[#78936e]">
          <AlertCircle size={20} />
        </span>
        <div>
          <h3 className="text-sm font-bold text-[#123f35]">نسخه آزمایشی پنل</h3>
          <p className="mt-1 text-xs leading-7 text-gray-500">
            اطلاعات این داشبورد نمونه هستند و هنوز از دیتابیس یا API دریافت
            نمی‌شوند.
          </p>
        </div>
      </section>
    </div>
  );
}
