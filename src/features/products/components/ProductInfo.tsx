import Link from "next/link";
import { CheckCircle2, ChevronLeft, Package, ShieldCheck } from "lucide-react";

type ProductInfoProps = {
  title: string;
  subtitle: string;
  sku: string;
  category: string;
  categoryHref: string;
  available: boolean;
};

export default function ProductInfo({
  title,
  subtitle,
  sku,
  category,
  categoryHref,
  available,
}: ProductInfoProps) {
  return (
    <section className="min-w-0">
      <nav
        aria-label="مسیر صفحه"
        className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-[#777970] sm:text-sm"
      >
        <Link href="/" className="transition hover:text-[#123f35]">
          خانه
        </Link>

        <ChevronLeft size={14} />

        <Link href={categoryHref} className="transition hover:text-[#123f35]">
          {category}
        </Link>

        <ChevronLeft size={14} />

        <span className="max-w-40 truncate text-[#343a33]">{title}</span>
      </nav>

      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-[#edf4e9] px-3 py-1 text-xs font-medium text-[#123f35]">
          {category}
        </span>

        <span className="text-xs text-[#777970]">کد محصول: {sku}</span>
      </div>

      <h1 className="text-2xl font-bold leading-10 tracking-tight text-[#183c32] sm:text-3xl sm:leading-[1.7]">
        {title}
      </h1>

      <p className="mt-3 text-sm leading-7 text-[#73766e] sm:text-base">
        {subtitle}
      </p>

      <div className="my-6 h-px bg-[#eae9e3]" />

      <div className="space-y-4">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
            <Package size={18} />
          </span>

          <div>
            <p className="text-sm font-semibold text-[#303b32]">
              بسته‌بندی مناسب
            </p>
            <p className="mt-1 text-xs leading-6 text-[#777970]">
              اطلاعات بسته‌بندی و مشخصات محصول را پیش از خرید بررسی کنید.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-[#123f35]">
            <ShieldCheck size={18} />
          </span>

          <div>
            <p className="text-sm font-semibold text-[#303b32]">خرید مطمئن</p>
            <p className="mt-1 text-xs leading-6 text-[#777970]">
              مشخصات و تعداد محصول انتخاب‌شده پیش از افزودن به سبد قابل بررسی
              است.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-2 rounded-xl border border-[#eae9e3] px-4 py-3">
        <CheckCircle2
          size={18}
          className={available ? "text-[#278052]" : "text-[#b45309]"}
        />
        <span
          className={`text-sm font-medium ${
            available ? "text-[#278052]" : "text-[#b45309]"
          }`}
        >
          {available ? "موجود در انبار" : "ناموجود"}
        </span>
      </div>
    </section>
  );
}
