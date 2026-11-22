import type { StorefrontProduct } from "../../types/product.types";
import ProductCard from "../ProductCard";

/**
 * Properties for the search results grid.
 */
interface SearchResultsGridProps {
  /** Products returned by the search API. */
  products: StorefrontProduct[];
}

/**
 * Renders search results using the shared product card.
 *
 * @param props - Search results.
 * @returns Responsive product grid.
 */
export default function SearchResultsGrid({
  products,
}: SearchResultsGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.slug} product={product} />
      ))}
    </div>
  );
}
