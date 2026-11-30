import "server-only";

/**
 * Resolves a backend media path to an absolute public URL.
 *
 * Backend media files are served through the `/static/` endpoint.
 * The API_BASE_URL environment variable contains the backend API URL.
 *
 * @param path - Relative media path or an absolute URL.
 * @returns Absolute public media URL, or an empty string when no path exists.
 */
export function getPublicMediaUrl(path: string | null | undefined): string {
  if (!path) {
    return "";
  }

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  const apiBaseUrl = process.env.API_BASE_URL;

  if (!apiBaseUrl) {
    throw new Error("API_BASE_URL is not configured");
  }

  const normalizedPath = path.replace(/^\/+/, "").replace(/^static\//, "");

  const backendOrigin = new URL(apiBaseUrl).origin;

  return new URL(`/static/${normalizedPath}`, backendOrigin).toString();
}
