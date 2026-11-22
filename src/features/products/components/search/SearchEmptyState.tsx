import Link from "next/link";
import { PackageSearch } from "lucide-react";

/**
 * Properties for the empty search state.
 */
interface SearchEmptyStateProps {
  /** Current search phrase. */
  query: string;
}

/**
 * Renders the empty state when no products match the search.
 *
 * @param props - Empty state properties.
 * @returns Empty search message and category navigation link.
 */
export default function SearchEmptyState({ query }: SearchEmptyStateProps) {
  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#dfe5dc] bg-white px-5 text-center">
      <div className="mb-4 grid size-16 place-items-center rounded-full bg-[#edf4e9]">
        <PackageSearch size={30} className="text-[#78936e]" />
      </div>

      <h2 className="text-lg font-bold text-[#123f35]">محصولی پیدا نشد!</h2>

      <p className="mt-2 max-w-sm text-sm leading-7 text-[#858d87]">
        {query
          ? `محصولی با عبارت «${query}» پیدا نکردیم. عبارت دیگری رو امتحان کن.`
          : "برای مشاهده محصولات، ابتدا عبارت موردنظرت رو جستجو کن."}
      </p>

      <Link
        href="/categories"
        className="mt-6 rounded-xl bg-[#123f35] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1b5b45]"
      >
        مشاهده دسته‌بندی‌ها
      </Link>
    </div>
  );
}
