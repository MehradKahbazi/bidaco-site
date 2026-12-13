import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

import type { Category } from "../types/category.types";

type CategoryPageHeaderProps = {
  title: string;
  description: string;
  image: string;
  productCount: number;
  parent: Category | null;
};

/**
 * Renders the category introduction and its navigation breadcrumb.
 *
 * @param props - Category information and product count.
 * @returns Category page header.
 */
export default function CategoryPageHeader({
  title,
  description,
  image,
  productCount,
  parent,
}: CategoryPageHeaderProps) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-[#eae9e3] bg-[#edf4e9]">
      <div className="grid items-center gap-4 p-5 sm:grid-cols-[1fr_180px] sm:p-7">
        <div className="relative z-10">
          <nav
            aria-label="مسیر دسته‌بندی"
            className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#6e786c]"
          >
            <Link href="/" className="hover:text-[#123f35]">
              خانه
            </Link>

            <ChevronLeft size={14} />

            {parent && (
              <>
                <Link
                  href={`/category/${parent.slug}`}
                  className="hover:text-[#123f35]"
                >
                  {parent.name}
                </Link>

                <ChevronLeft size={14} />
              </>
            )}

            <span className="font-medium text-[#123f35]">{title}</span>
          </nav>

          <h1 className="text-2xl font-bold text-[#123f35] sm:text-3xl">
            {title}
          </h1>

          {description && (
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#5f6c5e]">
              {description}
            </p>
          )}

          <p className="mt-4 text-xs font-medium text-[#123f35]">
            {new Intl.NumberFormat("fa-IR").format(productCount)} محصول
          </p>
        </div>

        <div className="relative mx-auto hidden aspect-square w-full max-w-[180px] overflow-hidden rounded-2xl bg-white/60 sm:block">
          <Image
            src={image}
            alt={title}
            fill
            sizes="180px"
            className="object-contain p-3 mix-blend-multiply"
            unoptimized
          />
        </div>
      </div>
    </section>
  );
}
