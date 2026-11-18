import "server-only";

import type { Category, CategoryDetail } from "../types/category.types";

/**
 * Standard success envelope returned by the NestJS API.
 */
interface ApiEnvelope<T> {
  /** Indicates whether the request succeeded. */
  success: boolean;
  /** Response payload. */
  data: T;
  /** Optional response metadata. */
  meta: unknown | null;
}

/**
 * Error shape returned by the global NestJS exception filter.
 */
interface ApiErrorEnvelope {
  success?: false;
  error?: {
    code?: string;
    message?: string | string[];
    details?: unknown;
  };
}

/**
 * Error raised when a category API request fails.
 */
export class CategoryApiError extends Error {
  /**
   * Creates a category API error.
   *
   * @param message - Human-readable error message.
   * @param status - HTTP response status.
   */
  constructor(
    message: string,
    public readonly status: number,
  ) {
    super(message);
    this.name = "CategoryApiError";
  }
}

const API_BASE_URL = process.env.API_BASE_URL;

/**
 * Requests category data from the backend and unwraps its success envelope.
 *
 * @typeParam T - Expected response payload type.
 * @param path - Backend API path, relative to the configured API base URL.
 * @returns Parsed response payload.
 * @throws CategoryApiError when the backend request fails.
 */
async function requestCategoryApi<T>(path: string): Promise<T> {
  if (!API_BASE_URL) {
    throw new Error("API_BASE_URL is not configured");
  }

  let response: Response;

  try {
    response = await fetch(
      `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`,
      {
        method: "GET",
        headers: {
          Accept: "application/json",
        },
        cache: "no-store",
      },
    );
  } catch {
    throw new CategoryApiError("ارتباط با سرور برقرار نشد", 503);
  }

  const result = (await response.json().catch(() => null)) as
    | ApiEnvelope<T>
    | ApiErrorEnvelope
    | null;

  if (!response.ok) {
    const errorMessage =
      result && "error" in result ? result.error?.message : undefined;

    const message = Array.isArray(errorMessage)
      ? errorMessage.join("، ")
      : (errorMessage ?? "خطا در دریافت اطلاعات دسته‌بندی");

    throw new CategoryApiError(message, response.status);
  }

  if (!result || !("data" in result) || result.success !== true) {
    throw new CategoryApiError("پاسخ دریافتی از سرور معتبر نیست", 502);
  }

  return result.data;
}

/**
 * Retrieves all active categories for the storefront.
 *
 * @returns A flat list of active categories.
 */
export function getCategories(): Promise<Category[]> {
  return requestCategoryApi<Category[]>("/categories");
}

/**
 * Retrieves one active category by its slug.
 *
 * @param slug - URL-friendly category identifier.
 * @returns Category details, or null when the category does not exist.
 * @throws CategoryApiError for backend or network errors other than 404.
 */
export async function getCategoryBySlug(
  slug: string,
): Promise<CategoryDetail | null> {
  try {
    return await requestCategoryApi<CategoryDetail>(
      `/categories/${encodeURIComponent(slug)}`,
    );
  } catch (error) {
    if (error instanceof CategoryApiError && error.status === 404) {
      return null;
    }

    throw error;
  }
}
