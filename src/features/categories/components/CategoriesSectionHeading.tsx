/**
 * Properties for the categories section heading.
 */
type CategoriesSectionHeadingProps = {
  /** Number of active categories. */
  count: number;
};

/**
 * Displays the categories section heading and active category count.
 *
 * @param props - Heading properties.
 * @returns Categories section heading.
 */
export default function CategoriesSectionHeading({
  count,
}: CategoriesSectionHeadingProps) {
  return (
    <div className="mb-7 flex items-end justify-between gap-4">
      <div>
        <h2 className="text-xl font-black text-[#123f35]">همه دسته‌بندی‌ها</h2>

        <p className="mt-2 text-sm text-gray-500">
          دسته‌بندی مناسب محصولات موردنظرت را پیدا کن.
        </p>
      </div>

      <span className="hidden rounded-full bg-[#f4f5f0] px-4 py-2 text-xs font-medium text-gray-500 sm:inline-flex">
        {new Intl.NumberFormat("fa-IR").format(count)} دسته‌بندی
      </span>
    </div>
  );
}
