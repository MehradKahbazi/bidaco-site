import ProductCard from "./ProductCard";

import type { StorefrontProduct } from "../types/product.types";

type ProductGridProps = {
  /** Products to render in the grid. */
  products: StorefrontProduct[];
};

/**
 * Renders a responsive grid of product cards.
 *
 * @param props - Component properties.
 * @param props.products - Products returned by the public products API.
 * @returns A responsive product-card grid.
 */
export default function ProductGrid({ products }: ProductGridProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
