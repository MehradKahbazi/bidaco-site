export { default as FeaturedProductsSection } from "./components/FeaturedProductsSection";

export { default as ProductGrid } from "./components/ProductGrid";

export { default as ProductCard } from "./components/ProductCard";

export {
  getFeaturedProducts,
  getProductBySlug,
  getProducts,
  getProductsByCategory,
} from "./api/products.api";

export type { ProductListQuery } from "./api/products.api";

export type {
  ProductImage,
  ProductListResult,
  ProductPaginationMeta,
  StorefrontProduct,
} from "./types/product.types";
