import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { getPublicMediaUrl } from "@/lib/media/media-url";

import type { Category } from "../types/category.types";

/**
 * Properties for a category listing card.
 */
type CategoryListingCardProps = {
  /** Category displayed by the card. */
  category: Category;
};

/**
 * Displays one category in the categories listing page.
 *
 * @param props - Category card properties.
 * @returns Category listing card.
 */
export default function CategoryListingCard({
  category,
}: CategoryListingCardProps) {
  const imageSource = category.image
    ? getPublicMediaUrl(category.image)
    : "/images/cat-copy.jpg";

  return (
    <Link
      href={`/category/${category.slug}`}
      className="group overflow-hidden rounded-2xl border border-[#eae9e3] bg-white transition duration-300 hover:-translate-y-1 hover:border-[#cbd9c7] hover:shadow-lg hover:shadow-[#123f35]/5"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#edf4e9]">
        <Image
          src={imageSource}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          unoptimized
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-3.5 sm:p-5">
        <h3 className="font-bold text-[#123f35] transition group-hover:text-[#78936e] sm:text-base">
          {category.name}
        </h3>

        {category.description && (
          <p className="mt-2 hidden text-xs leading-6 text-gray-500 sm:line-clamp-2 sm:block">
            {category.description}
          </p>
        )}

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-[#f0f0eb] pt-3">
          <span className="text-[11px] text-gray-400 sm:text-xs">
            مشاهده دسته‌بندی
          </span>

          <span className="flex size-7 items-center justify-center rounded-full bg-[#edf4e9] text-[#123f35] transition group-hover:bg-[#123f35] group-hover:text-white">
            <ArrowLeft size={15} />
          </span>
        </div>
      </div>
    </Link>
  );
}
