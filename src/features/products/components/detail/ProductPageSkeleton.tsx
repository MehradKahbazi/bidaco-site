/**
 * Displays the product detail loading skeleton.
 *
 * @returns Responsive product page placeholder.
 */
export default function ProductPageSkeleton() {
  return (
    <main
      dir="rtl"
      className="min-h-screen animate-pulse bg-[#fffefb] pb-36 md:pb-12"
    >
      <div className="mx-auto max-w-[1170px] px-4 py-5 sm:px-6 sm:py-8 lg:py-10">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8 lg:gap-12">
          <div className="aspect-square rounded-2xl bg-[#edf4e9]" />

          <div className="space-y-5">
            <div className="h-8 w-3/4 rounded-lg bg-[#edf4e9]" />
            <div className="h-5 w-1/2 rounded-lg bg-[#edf4e9]" />
            <div className="h-24 rounded-xl bg-[#edf4e9]" />
            <div className="h-12 rounded-xl bg-[#edf4e9]" />
          </div>
        </div>

        <div className="mt-12 h-40 rounded-2xl bg-[#edf4e9]" />
      </div>
    </main>
  );
}
