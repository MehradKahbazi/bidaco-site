/**
 * Displays a loading skeleton for the categories landing page.
 *
 * @returns Categories page loading skeleton.
 */
export default function CategoriesPageSkeleton() {
  return (
    <main
      dir="rtl"
      className="mx-auto min-h-screen max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="h-48 rounded-3xl bg-[#edf4e9] sm:h-56" />

      <div className="mb-7 mt-10 space-y-3">
        <div className="h-6 w-40 rounded bg-[#edf4e9]" />
        <div className="h-4 w-64 rounded bg-[#edf4e9]" />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-2xl border border-[#eae9e3]"
          >
            <div className="aspect-[4/3] bg-[#edf4e9]" />

            <div className="space-y-3 p-5">
              <div className="h-4 w-2/3 rounded bg-[#edf4e9]" />
              <div className="h-3 w-full rounded bg-[#edf4e9]" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
