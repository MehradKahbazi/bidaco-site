"use client";

import Image from "next/image";

import { usePublicBanners } from "@/features/admin/banners/hooks/use-banners";

import type { BannerPlacement } from "@/features/admin/banners/types/banner.types";

/**
 * Defines the placement used to retrieve and display public banners.
 */
type PublicBannerSectionProps = {
  placement: Extract<BannerPlacement, "middle" | "bottom">;
};

/**
 * Renders one public banner with responsive imagery and optional navigation.
 *
 * @param banner - Public banner data returned by the API.
 * @returns A responsive banner card.
 */
function PublicBannerCard({
  banner,
}: {
  banner: {
    id: number;
    title: string;
    description: string | null;
    link: string | null;
    desktopImage: string;
    mobileImage: string;
  };
}) {
  const content = (
    <>
      <Image
        src={banner.desktopImage}
        alt={banner.title}
        fill
        unoptimized
        sizes="(max-width: 640px) 100vw, 1170px"
        className="hidden object-cover sm:block"
      />

      <Image
        src={banner.mobileImage}
        alt={banner.title}
        fill
        unoptimized
        sizes="100vw"
        className="object-cover sm:hidden"
      />

      <div className="absolute inset-0 bg-gradient-to-l from-[#123f35]/85 via-[#123f35]/45 to-transparent" />

      <div className="relative flex h-full max-w-[620px] flex-col items-start justify-center p-5 text-right sm:p-8">
        <h2 className="text-xl font-extrabold leading-relaxed text-white sm:text-3xl">
          {banner.title}
        </h2>

        {banner.description && (
          <p className="mt-2 max-w-[460px] text-sm leading-7 text-white/90 sm:text-base">
            {banner.description}
          </p>
        )}

        {banner.link && (
          <span className="mt-4 inline-flex h-9 items-center rounded-full bg-white px-5 text-sm font-semibold text-[#123f35] transition-colors hover:bg-[#eae9e3]">
            مشاهده جزئیات
          </span>
        )}
      </div>
    </>
  );

  return (
    <article className="relative isolate h-[220px] overflow-hidden rounded-2xl bg-[#eae9e3] sm:h-[260px]">
      {banner.link ? (
        <a
          href={banner.link}
          aria-label={banner.title}
          className="absolute inset-0"
        >
          {content}
        </a>
      ) : (
        content
      )}
    </article>
  );
}

/**
 * Loads and displays active banners assigned to a storefront section.
 *
 * @param placement - Public placement to retrieve.
 * @returns The banner section, or null when no banners are available.
 */
export default function PublicBannerSection({
  placement,
}: PublicBannerSectionProps) {
  const { data: banners = [] } = usePublicBanners(placement);

  if (banners.length === 0) {
    return null;
  }

  return (
    <section
      aria-label={placement === "middle" ? "بنرهای میانی" : "بنرهای انتهایی"}
      className="mx-auto my-8 grid max-w-[1170px] grid-cols-1 gap-4 px-4 sm:my-10 sm:px-6"
    >
      {banners.map((banner) => (
        <PublicBannerCard key={banner.id} banner={banner} />
      ))}
    </section>
  );
}
