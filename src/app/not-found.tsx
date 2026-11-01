import Link from "next/link";
import { ArrowLeft, Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main
      dir="rtl"
      className="flex min-h-[65vh] items-center justify-center px-4 py-16"
    >
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto mb-6 flex size-24 items-center justify-center rounded-full bg-[#edf4e9]">
          <Search size={38} strokeWidth={1.5} className="text-[#78936e]" />
        </div>

        <p className="text-sm font-bold tracking-widest text-[#78936e]">
          ERROR 404
        </p>

        <h1 className="mt-3 text-2xl font-extrabold text-[#123f35] sm:text-3xl">
          صفحه‌ای که دنبالش هستی پیدا نشد!
        </h1>

        <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-[#858d87]">
          ممکنه آدرس صفحه اشتباه باشه یا این صفحه حذف شده باشه. می‌تونی به صفحه
          اصلی برگردی یا محصولات فروشگاه رو ببینی.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#123f35] px-5 text-sm font-bold text-white transition hover:bg-[#1b5b45]"
          >
            <Home size={17} />
            صفحه اصلی
          </Link>

          <Link
            href="/products"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#eae9e3] bg-white px-5 text-sm font-bold text-[#123f35] transition hover:bg-[#f5f7f2]"
          >
            مشاهده محصولات
            <ArrowLeft size={17} />
          </Link>
        </div>
      </div>
    </main>
  );
}
