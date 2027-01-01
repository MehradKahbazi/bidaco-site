"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Leaf, ChevronLeft, ChevronRight } from "lucide-react";

import { usePublicBanners } from "@/features/admin/banners/hooks/use-banners";

/**
 * Renders the static hero content while no public hero banners are available.
 *
 * @returns The existing storefront hero design.
 */
function DefaultHeroSection() {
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
    </section>
  );
}

/**
 * Displays an API-managed hero banner with responsive desktop and mobile images.
 *
 * @returns The selected hero banner and navigation controls.
 */
export default function HeroSection() {
  const { data: banners = [] } = usePublicBanners("hero");
  const [activeIndex, setActiveIndex] = useState(0);

  if (banners.length === 0) {
    return <DefaultHeroSection />;
  }

  const safeIndex = activeIndex % banners.length;
  const banner = banners[safeIndex];

  const bannerContent = (
    <>
      <Image
        src={banner.desktopImage}
        alt={banner.title}
        fill
        priority={safeIndex === 0}
        unoptimized
        sizes="100vw"
        className="hidden object-cover object-center sm:block"
      />

      <Image
        src={banner.mobileImage}
        alt={banner.title}
        fill
        priority={safeIndex === 0}
        unoptimized
        sizes="100vw"
        className="object-cover object-center sm:hidden"
      />

      <div className="absolute inset-0 bg-gradient-to-b from-[#f2f5ec]/95 via-[#f2f5ec]/75 to-transparent sm:bg-gradient-to-l sm:from-[#f2f5ec]/95 sm:via-[#f2f5ec]/80 sm:via-35% sm:to-transparent" />

      <div className="relative mx-auto flex h-full max-w-[1170px] flex-col items-start px-5 pt-8 text-right sm:px-6 sm:pt-12">
        <div className="mb-3 flex items-center gap-1.5 text-base font-semibold text-[#173f36]">
          <Leaf size={16} className="rounded-full bg-[#d9e8d7] p-0.5" />
          فروشگاه آنلاین کاغذ
        </div>

        <h1 className="mb-3 max-w-[540px] text-[32px] font-extrabold leading-[1.45] tracking-tight text-[#153f35] sm:text-[44px]">
          {banner.title}
        </h1>

        {banner.description && (
          <p className="mb-5 max-w-[360px] text-base leading-7 text-[#405b53] sm:text-[17px]">
            {banner.description}
          </p>
        )}

        {banner.link && (
          <a
            href={banner.link}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-full bg-[#123f35] px-5 text-base font-semibold text-white transition-colors hover:bg-[#226b56]"
          >
            مشاهده جزئیات
            <ArrowLeft size={16} />
          </a>
        )}
      </div>
    </>
  );

  return (
    <section className="relative isolate h-[410px] overflow-hidden bg-[#e9eee4] sm:h-[367px] lg:h-[367px]">
      {banner.link ? (
        <div className="absolute inset-0">{bannerContent}</div>
      ) : (
        bannerContent
      )}

      {banners.length > 1 && (
        <>
          <div
            className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 items-center gap-1.5"
            dir="ltr"
          >
            {banners.map((item, index) => (
              <button
                key={item.id}
                type="button"
                aria-label={`نمایش بنر ${index + 1}`}
                aria-current={index === safeIndex}
                onClick={() => setActiveIndex(index)}
                className={`h-[5px] rounded-full transition-all ${
                  index === safeIndex
                    ? "w-5 bg-[#123f35]"
                    : "w-1.5 bg-[#dce2d9]"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            aria-label="بنر قبلی"
            onClick={() =>
              setActiveIndex((current) =>
                current === 0 ? banners.length - 1 : current - 1,
              )
            }
            className="absolute left-3 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-[#123f35] shadow-sm transition hover:bg-white"
          >
            <ChevronLeft size={20} />
          </button>

          <button
            type="button"
            aria-label="بنر بعدی"
            onClick={() =>
              setActiveIndex((current) => (current + 1) % banners.length)
            }
            className="absolute right-3 top-1/2 z-10 grid size-9 -translate-y-1/2 place-items-center rounded-full bg-white/85 text-[#123f35] shadow-sm transition hover:bg-white"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}
    </section>
  );
}
