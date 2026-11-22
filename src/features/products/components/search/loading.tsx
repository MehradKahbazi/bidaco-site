/**
 * Renders the loading skeleton for the storefront search page.
 *
 * @returns Search page loading placeholder.
 */
export default function SearchLoading() {
  return (
    <main className="min-h-screen animate-pulse bg-[#fffefb] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="h-4 w-40 rounded bg-[#edf4e9]" />

        <div className="mb-8 mt-8 space-y-4">
          <div className="h-9 w-48 rounded bg-[#edf4e9]" />
          <div className="h-5 w-64 rounded bg-[#edf4e9]" />
        </div>

        <div className="mb-8 h-12 rounded-xl bg-[#edf4e9]" />

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="aspect-[4/5] rounded-2xl bg-[#edf4e9]"
            />
          ))}
        </div>
      </div>
    </main>
  );
}
