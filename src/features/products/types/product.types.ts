/**
 * Image metadata returned by the public product API.
 */
export interface ProductImage {
  /** Unique media identifier. */
  id: number;

  /** Public path or URL of the image. */
  path: string;

  /** Optional alternative text for accessibility. */
  alt: string | null;

  /** Whether this image is the product's primary image. */
  isPrimary: boolean;

  /** Display order assigned in the product media collection. */
  sortOrder: number;
}

/**
 * Compact product representation returned by public listing endpoints.
 *
 * Decimal database values may be serialized as strings by the API, so price
 * fields intentionally accept both strings and numbers.
 */
export interface StorefrontProduct {
  /** Unique product identifier. */
  id: number;

  /** Product display name. */
  name: string;

  /** URL-friendly product identifier. */
  slug: string;

  /** Short product description, when provided. */
  shortDescription: string | null;

  /** Whether the product is marked as featured. */
  featured: boolean;

  /** Average customer rating. */
  averageRating: number;

  /** Number of customer reviews. */
  reviewCount: number;

  /** Lowest price among active variants, or null when unavailable. */
  price: number | string | null;

  /** Comparison price for the selected lowest-priced variant. */
  comparePrice: number | string | null;

  /** Whether any active variant has available inventory. */
  inStock: boolean;

  /** Total available quantity across active variants and warehouses. */
  availableQuantity: number;

  /** Primary brand information, when the brand is active. */
  brand: {
    id: number;
    name: string;
    slug: string;
    logo: string | null;
  } | null;

  /** Primary category information, when the category is active. */
  category: {
    id: number;
    name: string;
    slug: string;
  } | null;

  /** Primary product image, or null when no image is assigned. */
  image: ProductImage | null;

  /** All product images in storefront display order. */
  images: ProductImage[];
}

/**
 * Pagination metadata returned by public product listing endpoints.
 */
export interface ProductPaginationMeta {
  /** Current one-based page number. */
  page: number;

  /** Maximum number of products per page. */
  limit: number;

  /** Total number of matching products. */
  total: number;

  /** Number of pages available for the current query. */
  totalPages: number;
}

/**
 * Standard success envelope returned by the NestJS API.
 *
 * @typeParam T - Type of the response payload.
 */
interface ProductApiEnvelope<T> {
  /** Indicates whether the request succeeded. */
  success: boolean;

  /** Response payload. */
  data: T;

  /** Optional pagination metadata. */
  meta: ProductPaginationMeta | null;
}

/**
 * Error shape returned by the application's global API exception filter.
 */
interface ProductApiErrorEnvelope {
  /** Error response marker. */
  success?: false;

  /** Structured error details. */
  error?: {
    /** Stable machine-readable error code. */
    code?: string;

    /** Human-readable error message. */
    message?: string | string[];

    /** Optional validation or diagnostic details. */
    details?: unknown;
  };

  /** Fallback message shape used by some HTTP exceptions. */
  message?: string | string[];
}

/**
 * Result returned by public product listing functions.
 */
export interface ProductListResult {
  /** Products returned by the backend. */
  items: StorefrontProduct[];

  /** Pagination details for the returned products. */
  meta: ProductPaginationMeta;
}

/**
 * Error raised when a public product API request fails.
 */
export class ProductApiError extends Error {
  /**
   * Creates a product API error.
   *
   * @param message - Human-readable error message.
   * @param status - HTTP response status code.
   */
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "ProductApiError";
  }
}

/**
 * Parses a potentially unknown API error message into readable Persian text.
 *
 * @param message - Message value returned by the backend.
 * @returns A readable message suitable for displaying in the storefront.
 */
export function getProductApiErrorMessage(
  message: string | string[] | undefined,
): string {
  if (Array.isArray(message)) {
    return message.join("، ");
  }

  return message ?? "خطا در دریافت اطلاعات محصولات";
}

/**
 * Safely unwraps a product API success envelope.
 *
 * @typeParam T - Expected response payload type.
 * @param result - Parsed API response.
 * @returns The response payload.
 * @throws ProductApiError when the response does not match the success shape.
 */
export function unwrapProductApiResponse<T>(
  result: ProductApiEnvelope<T> | ProductApiErrorEnvelope | null,
): ProductApiEnvelope<T> {
  if (!result || !("data" in result) || result.success !== true) {
    const message =
      result && "error" in result
        ? getProductApiErrorMessage(result.error?.message)
        : result && "message" in result
          ? getProductApiErrorMessage(result.message)
          : "پاسخ دریافتی از سرور معتبر نیست";

    throw new ProductApiError(message, 502);
  }

  return result;
}
