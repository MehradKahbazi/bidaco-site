/**
 * Displays a skeleton while category information and products are loading.
 *
 * @returns Category page loading skeleton.
 */
export default function CategoryPageFallback() {
  return (
    <main
      dir="rtl"
      className="mx-auto max-w-7xl animate-pulse px-4 py-8 sm:px-6 lg:px-8"
    >
      <div className="h-4 w-40 rounded bg-[#edf4e9]" />

      <div className="mt-8 space-y-4">
        <div className="h-9 w-64 rounded bg-[#edf4e9]" />
        <div className="h-5 max-w-xl rounded bg-[#edf4e9]" />
      </div>

      <div className="mt-8 aspect-[16/5] rounded-3xl bg-[#edf4e9]" />

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className="aspect-[3/4] rounded-2xl bg-[#edf4e9]" />
        ))}
      </div>
    </main>
  );
}
