/**
 * Resolves a backend media path to an absolute public image URL.
 *
 * Backend media files are served from the `/static/` prefix.
 * The API_BASE_URL environment variable is expected to contain
 * the absolute backend API URL, for example:
 * https://api.example.com/api/v1
 *
 * @param path Relative media path or an already absolute image URL.
 * @returns Absolute image URL, or an empty string when no path is provided.
 */
export function getProductImageUrl(path: string | null | undefined): string {
  if (!path) {
    return "";
  }

  /**
   * Preserve absolute URLs without changing their origin or path.
   */
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const apiBaseUrl = process.env.API_BASE_URL;

  if (!apiBaseUrl) {
    throw new Error("API_BASE_URL is not configured");
  }

  /**
   * Remove leading slashes so the backend static path is predictable.
   */
  const normalizedPath = path.replace(/^\/+/, "");

  /**
   * Resolve media paths from the backend root rather than from /api/v1.
   */
  const backendOrigin = new URL(apiBaseUrl).origin;
  const staticPath = `/static/${normalizedPath}`;

  return new URL(staticPath, backendOrigin).toString();
}
