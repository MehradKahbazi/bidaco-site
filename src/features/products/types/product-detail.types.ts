/**
 * Public image representation returned by the product API.
 */
export interface ProductDetailImage {
  /** Unique media identifier. */
  id: number | string;
  /** Relative path of the image on the backend static server. */
  path: string;
  /** Accessible image description. */
  alt: string | null;
  /** Whether this image is the primary product image. */
  isPrimary: boolean;
  /** Display order of the image. */
  sortOrder: number;
}

/**
 * Product brand information included in the public product response.
 */
export interface ProductDetailBrand {
  /** Unique brand identifier. */
  id: number | string;
  /** Brand display name. */
  name: string;
  /** URL-friendly brand identifier. */
  slug: string;
  /** Optional brand logo path. */
  logo: string | null;
}

/**
 * Product category information included in the public product response.
 */
export interface ProductDetailCategory {
  /** Unique category identifier. */
  id: number | string;
  /** Category display name. */
  name: string;
  /** URL-friendly category identifier. */
  slug: string;
}

/**
 * Attribute value attached to a product variant.
 */
export interface ProductVariantAttribute {
  /** Unique attribute-value identifier. */
  id: number | string;
  /** Parent attribute identifier. */
  attributeId: number | string;
  /** Attribute display name. */
  attributeName: string;
  /** URL-friendly attribute identifier. */
  attributeSlug: string;
  /** Selected attribute value. */
  value: string;
  /** URL-friendly selected value. */
  valueSlug: string;
  /** Optional hexadecimal color value. */
  colorHex: string | null;
}

/**
 * Purchase option returned for a product variant.
 */
export interface StorefrontProductVariant {
  /** Unique variant identifier. */
  id: number | string;
  /** Variant SKU. */
  sku: string;
  /** Optional barcode. */
  barcode: string | null;
  /** Human-readable variant label. */
  label: string;
  /** Current variant price as returned by the API. */
  price: string;
  /** Previous or comparison price, when available. */
  comparePrice: string | null;
  /** Whether this variant is the default variant. */
  isDefault: boolean;
  /** Minimum quantity allowed for an order. */
  minOrderQuantity: number;
  /** Quantity increment applied to order quantity changes. */
  orderQuantityStep: number;
  /** Maximum quantity that can be purchased through online payment. */
  maxOnlineOrderQuantity: number;
  /** Whether this variant currently has available stock. */
  available: boolean;
  /** Available quantity across active warehouses. */
  availableQuantity: number;
  /** Attributes selected for this variant. */
  attributes: ProductVariantAttribute[];
}

/**
 * Product specification returned by the public product API.
 */
export interface StorefrontProductSpecification {
  /** Unique specification identifier. */
  id: number | string;
  /** Related attribute identifier. */
  attributeId: number | string;
  /** Specification display name. */
  name: string;
  /** URL-friendly attribute identifier. */
  slug: string;
  /** Attribute data type. */
  type: string;
  /** Optional measurement unit. */
  unit: string | null;
  /** Selected or manually entered specification value. */
  value: string | number | null;
  /** Optional numeric representation of the value. */
  numericValue: number | null;
}

/**
 * Compact product representation used in the related-products section.
 */
export interface StorefrontRelatedProduct {
  /** Unique product identifier. */
  id: number | string;
  /** Product display name. */
  name: string;
  /** URL-friendly product identifier. */
  slug: string;
  /** Current price as returned by the API. */
  price: string | null;
  /** Previous or comparison price, when available. */
  comparePrice: string | null;
  /** Primary product image, when available. */
  image: ProductDetailImage | null;
}

/**
 * Complete public product detail response.
 *
 * This interface follows the response assembled by the backend
 * ProductsService.findBySlug() method.
 */
export interface StorefrontProductDetail {
  /** Unique product identifier. */
  id: number | string;
  /** URL-friendly product identifier. */
  slug: string;
  /** Product display name. */
  name: string;
  /** Short product description. */
  shortDescription: string | null;
  /** Full product description. */
  description: string | null;
  /** Whether the product is featured. */
  featured: boolean;
  /** Average customer rating. */
  averageRating: number;
  /** Number of customer reviews. */
  reviewCount: number;
  /** Current displayed product price. */
  price: string | null;
  /** Previous or comparison product price. */
  comparePrice: string | null;
  /** Whether any active variant has available stock. */
  inStock: boolean;
  /** Total available quantity across active variants. */
  availableQuantity: number;
  /** Product brand, when assigned and active. */
  brand: ProductDetailBrand | null;
  /** Primary product category, when assigned and active. */
  category: ProductDetailCategory | null;
  /** Primary product image. */
  image: ProductDetailImage | null;
  /** All product images ordered for display. */
  images: ProductDetailImage[];
  /** SKU of the first selected active variant, if available. */
  sku: string | null;
  /** Active purchase variants. */
  variants: StorefrontProductVariant[];
  /** Product specifications. */
  specifications: StorefrontProductSpecification[];
  /** Products explicitly related to this product. */
  relatedProducts: StorefrontRelatedProduct[];
}
