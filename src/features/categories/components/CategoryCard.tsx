import Image from "next/image";
import Link from "next/link";

import { getPublicMediaUrl } from "@/lib/media/media-url";

import type { Category } from "../types/category.types";

type CategoryCardProps = {
  category: Category;
};

/**
 * Displays a category card on the storefront home page.
 *
 * @param props - Category information.
 * @returns Linked category card.
 */
export default function CategoryCard({ category }: CategoryCardProps) {
  const imageUrl = category.image
    ? getPublicMediaUrl(category.image)
    : "/images/cat-copy.jpg";

  return (
    <Link
      href={`/category/${category.slug}`}
      className="flex min-w-0 flex-col items-center justify-center gap-1 overflow-hidden rounded-[14px] bg-[#f3f0ea86] transition-colors hover:bg-[#efede6]"
    >
      <div className="relative w-full overflow-hidden rounded-[10px]">
        <Image
          src={imageUrl}
          alt={category.name}
          width={180}
          height={180}
          unoptimized
          sizes="(max-width: 640px) 30vw, 16vw"
          className="aspect-square w-full rounded-[10px] object-contain p-0 mix-blend-multiply"
        />

        <span className="absolute bottom-0 z-20 w-full whitespace-nowrap bg-[#f3f0ea8c] px-1 py-1.5 text-center text-[14px] font-semibold sm:py-3 sm:text-[14px]">
          {category.name}
        </span>
      </div>
    </Link>
  );
}
