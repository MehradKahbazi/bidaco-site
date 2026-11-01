import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Package } from "lucide-react";

import OrderDetails from "@/features/account/components/OrderDetails";
import { mockOrderDetails } from "@/features/account/data/order-details.mock";

type OrderDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default function OrderDetailsPage({ params }: OrderDetailsPageProps) {
  return (
    <Suspense fallback={<OrderDetailsFallback />}>
      <OrderDetailsContent params={params} />
    </Suspense>
  );
}

async function OrderDetailsContent({ params }: OrderDetailsPageProps) {
  const { id } = await params;

  if (id !== mockOrderDetails.id) {
    return (
      <section className="rounded-2xl border border-[#eae9e3] bg-white px-5 py-12 text-center">
        <div className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-[#edf4e9] text-[#123f35]">
          <Package size={26} />
        </div>

        <h2 className="mt-4 text-lg font-bold text-[#123f35]">
          جزئیات این سفارش موجود نیست
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          اطلاعات جزئیات فعلاً فقط برای سفارش نمونه ۱۰۰۱ تعریف شده است.
        </p>

        <Link
          href="/account/orders"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#1b5144]"
        >
          <ArrowRight size={17} />
          بازگشت به سفارش‌ها
        </Link>
      </section>
    );
  }

  return <OrderDetails order={mockOrderDetails} />;
}

function OrderDetailsFallback() {
  return (
    <div className="animate-pulse space-y-5">
      <div className="h-8 w-36 rounded-lg bg-[#edf4e9]" />
      <div className="h-48 rounded-2xl bg-[#edf4e9]" />
      <div className="h-64 rounded-2xl bg-[#edf4e9]" />
      <div className="h-56 rounded-2xl bg-[#edf4e9]" />
    </div>
  );
}
