import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Leaf } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative isolate h-[410px] overflow-hidden bg-[#e9eee4] sm:h-[367px] lg:h-[367px]">
      <Image
        src="/images/hero-paper.jpg"
        alt="کاغذهای سفید روی میز چوبی در کنار برگ‌های سبز"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[40%_center] sm:object-center"
      />

      <div className="absolute inset-0 -z-0 bg-gradient-to-b from-[#f2f5ec]/95 via-[#f2f5ec]/75 to-transparent sm:bg-gradient-to-l sm:from-[#f2f5ec]/95 sm:via-[#f2f5ec]/80 sm:via-35% sm:to-transparent" />

      <div className="relative mx-auto flex h-full max-w-[1170px] flex-col items-start px-5 pt-8 text-right sm:px-6 sm:pt-12">
        <div className="mb-3 flex items-center gap-1.5 text-base font-semibold text-[#173f36]">
          <Leaf size={16} className="rounded-full bg-[#d9e8d7] p-0.5" />
          فروشگاه آنلاین کاغذ
        </div>

        <h1 className="mb-3 text-[38px] font-extrabold leading-[1.45] tracking-tight text-[#153f35] sm:text-[44px]">
          کاغذ،
          <br />
          آغاز هر ایده‌ای
        </h1>

        <p className="mb-5 max-w-[360px] text-base leading-7 text-[#405b53] sm:text-[17px]">
          از کاغذهای اداری و تحریر تا کاغذهای تخصصی،
          <br className="hidden sm:block" />
          همه‌چیز برای کار و خلاقیت شما.
        </p>

        <Link
          href="#products"
          className="inline-flex h-9 items-center justify-center gap-2 rounded-full bg-[#123f35] px-5 text-base font-semibold text-white transition-colors hover:bg-[#226b56]"
        >
          مشاهده محصولات
          <ArrowLeft size={16} />
        </Link>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5"
        dir="ltr"
      >
        <span className="h-[5px] w-5 rounded-full bg-[#123f35]" />
        <i className="size-1.5 rounded-full bg-[#dce2d9]" />
        <i className="size-1.5 rounded-full bg-[#dce2d9]" />
        <i className="size-1.5 rounded-full bg-[#dce2d9]" />
      </div>
    </section>
  );
}
