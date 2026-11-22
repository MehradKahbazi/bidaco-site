import ProductStatCard from "./ProductStatCard";

interface ProductsStatsProps {
  total: number;
  active: number;
  draft: number;
  inactive: number;
}

/**
 * Renders product listing statistics.
 *
 * Status counts represent the currently loaded page, while total represents
 * the complete product count returned by the backend.
 *
 * @param props - Product statistics.
 * @returns Product statistics section.
 */
export default function ProductsStats({
  total,
  active,
  draft,
  inactive,
}: ProductsStatsProps) {
  return (
    <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
      <ProductStatCard label="کل محصولات" value={total} />

      <ProductStatCard label="فعال در این صفحه" value={active} />

      <ProductStatCard label="پیش‌نویس در این صفحه" value={draft} warning />

      <ProductStatCard label="غیرفعال در این صفحه" value={inactive} warning />
    </section>
  );
}
