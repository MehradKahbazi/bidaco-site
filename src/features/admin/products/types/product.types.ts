/**
 * Publication states supported by the backend Product entity.
 */
export type AdminProductStatus = "DRAFT" | "ACTIVE" | "INACTIVE";

/**
 * Legacy publication states used by the original mock-based product form.
 *
 * This type is temporary compatibility support. It should be removed when
 * the product form is connected to the backend create/update endpoints.
 */
export type LegacyAdminProductStatus = "published" | "draft" | "archived";

/**
 * Legacy product structure used by the original mock-based admin form.
 *
 * It is intentionally kept separate from AdminProduct because the backend
 * stores SKU, price, and stock on product variants rather than directly on
 * the product entity.
 *
 * @deprecated Replace this type when the admin product form is connected.
 */
export interface LegacyAdminProduct {
  id: string;
  title: string;
  slug: string;
  sku: string;
  category: string;
  price: number;
  stock: number;
  status: LegacyAdminProductStatus;
  image?: string;
  createdAt: string;
}

/**
 * Represents a warehouse stock record attached to a product variant.
 */
export interface AdminProductStock {
  id: number;
  quantity: number;
  reservedQuantity: number;
  warehouse?: {
    id: number;
    name: string;
  } | null;
}

/**
 * Represents a purchasable product variant returned by the admin API.
 *
 * Price and SKU belong to variants rather than the parent product.
 */
export interface AdminProductVariant {
  id: number;
  sku: string;
  price: string | number;
  comparePrice: string | number | null;
  active: boolean;
  sortOrder: number;
  stocks: AdminProductStock[];
}

/**
 * Represents a category relation returned with an administrative product.
 */
export interface AdminProductCategory {
  id: number;
  name: string;
  slug: string;
}

/**
 * Represents the media relation attached to a product.
 */
export interface AdminProductMedia {
  id: number;
  sortOrder: number;
  isPrimary: boolean;
  media?: {
    id: number;
    path: string;
    mimeType: string | null;
  } | null;
}

/**
 * Represents the product fields required by the admin listing.
 *
 * This interface intentionally contains only fields used by the listing
 * screen. The complete product detail response is handled separately
 * when the create/edit form is connected.
 */
export interface AdminProduct {
  id: number;
  name: string;
  slug: string;
  status: AdminProductStatus;
  featured: boolean;
  createdAt: string;
  primaryCategory?: AdminProductCategory | null;
  categories: AdminProductCategory[];
  variants: AdminProductVariant[];
  media: AdminProductMedia[];
}

/**
 * Pagination metadata returned by the admin products query service.
 */
export interface AdminProductsPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

/**
 * Data returned inside the standard API response envelope.
 */
export interface AdminProductsPageData {
  items: AdminProduct[];
  meta: AdminProductsPagination;
}

/**
 * Standard API response envelope used by the storefront API client.
 */
export interface AdminProductsApiResponse<T> {
  success: boolean;
  data: T;
  meta: unknown | null;
}

/**
 * Query parameters supported by AdminProductsQueryDto.
 */
export interface AdminProductsQuery {
  page: number;
  limit: number;
  search?: string;
  status?: AdminProductStatus;
  featured?: boolean;
  hasActiveVariant?: boolean;
}

/**
 * Formats a numeric price for Persian storefront display.
 *
 * @param value - Price returned by the backend.
 * @returns A Persian-formatted integer string.
 */
export function formatAdminPrice(
  value: string | number | null | undefined,
): string {
  const price = Number(value ?? 0);

  if (!Number.isFinite(price)) {
    return "۰";
  }

  return new Intl.NumberFormat("fa-IR").format(price);
}

/**
 * Calculates available inventory for a product variant.
 *
 * Available quantity is the physical quantity minus the reserved quantity.
 *
 * @param variant - Product variant with its warehouse stock records.
 * @returns Total available quantity across all returned warehouses.
 */
export function getVariantAvailableStock(variant: AdminProductVariant): number {
  return (variant.stocks ?? []).reduce((total, stock) => {
    const quantity = Number(stock.quantity) || 0;
    const reservedQuantity = Number(stock.reservedQuantity) || 0;

    return total + Math.max(0, quantity - reservedQuantity);
  }, 0);
}

/**
 * Calculates total available inventory across all variants of a product.
 *
 * @param product - Product whose variant inventory should be summarized.
 * @returns Sum of available quantities across its variants.
 */
export function getProductAvailableStock(product: AdminProduct): number {
  return (product.variants ?? []).reduce(
    (total, variant) => total + getVariantAvailableStock(variant),
    0,
  );
}

/**
 * Returns the category name used by the admin listing.
 *
 * The primary category takes precedence. If it is absent, the first
 * associated category is used as a display fallback.
 *
 * @param product - Product whose category should be displayed.
 * @returns Category name or an em dash when no category is assigned.
 */
export function getProductCategoryName(product: AdminProduct): string {
  return product.primaryCategory?.name ?? product.categories?.[0]?.name ?? "—";
}

/**
 * Returns the first variant in the backend-defined sort order.
 *
 * The admin query service orders variants by sortOrder ascending.
 *
 * @param product - Product whose primary variant should be retrieved.
 * @returns First variant or null when the product has no variants.
 */
export function getPrimaryProductVariant(
  product: AdminProduct,
): AdminProductVariant | null {
  return product.variants?.[0] ?? null;
}

/**
 * Returns the primary product image path when one is assigned.
 *
 * A media record explicitly marked as primary takes precedence. If no
 * primary record exists, the first ordered media record is used.
 *
 * @param product - Product whose image should be retrieved.
 * @returns Stored media path or null when no image exists.
 */
export function getProductImagePath(product: AdminProduct): string | null {
  const mediaItems = product.media ?? [];

  const selectedMedia =
    mediaItems.find((item) => item.isPrimary) ?? mediaItems[0];

  return selectedMedia?.media?.path ?? null;
}
