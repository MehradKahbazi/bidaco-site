import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BulkPurchaseBanner() {
  return (
    <section className="relative isolate mx-4 my-6 h-[190px] overflow-hidden rounded-2xl bg-[#f1efe8] sm:mx-auto sm:my-7 sm:h-[169px] sm:max-w-[1120px]">
      <Image
        src="/images/bulk-paper.jpg"
        alt="کاغذهای سفید در کنار گیاه"
        fill
        sizes="100vw"
        className="object-cover object-[60%_center]"
      />

      <div className="absolute inset-0 -z-0 bg-gradient-to-b from-[#faf8f2]/95 via-[#faf8f2]/80 to-transparent sm:bg-gradient-to-l sm:from-[#faf8f2]/95 sm:via-[#faf8f2]/80 sm:via-35% sm:to-transparent" />

      <div className="relative px-4 pt-4 text-right sm:px-7 sm:pt-5">
        <span className="inline-flex rounded-full bg-[#e5eee4] px-2.5 py-1 text-[13px] font-bold text-[#34664e]">
          ♥ پیشنهاد ویژه
        </span>

        <h2 className="mt-1.5 text-[22px] font-extrabold leading-relaxed text-[#153f35] sm:text-[26px]">
          تا ۲۵٪ تخفیف برای خرید عمده
        </h2>

        <p className="mb-2 max-w-[360px] text-[14px] leading-5 text-[#53665d] sm:mb-2.5">
          اگر به‌دنبال خرید عمده هستید، با ما تماس بگیرید
          <br className="hidden sm:block" />
          تا از تخفیف‌های ویژه بهره‌مند شوید.
        </p>

        <Link
          href="#contact"
          className="inline-flex h-7 items-center gap-2 rounded-full bg-[#123f35] px-4 text-[14px] font-semibold text-white hover:bg-[#226b56]"
        >
          مشاهده جزئیات
          <ArrowLeft size={14} />
        </Link>
      </div>
    </section>
  );
}
