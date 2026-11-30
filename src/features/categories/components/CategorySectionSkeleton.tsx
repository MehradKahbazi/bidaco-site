/**
 * Displays a loading skeleton for the home page category section.
 *
 * @returns Category section loading skeleton.
 */
export default function CategorySectionSkeleton() {
  return (
    <section id="categories" className="animate-pulse pt-7">
      <div className="mb-5 space-y-2">
        <div className="h-6 w-36 rounded bg-[#edf4e9]" />
        <div className="h-4 w-52 rounded bg-[#edf4e9]" />
      </div>

      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6 lg:gap-5">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="aspect-square rounded-[14px] bg-[#edf4e9]"
          />
        ))}
      </div>
    </section>
  );
}
