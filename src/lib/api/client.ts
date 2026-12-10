type ClientApiOptions = RequestInit;

/**
 * Sends an API request and parses the standard response envelope.
 *
 * @param path - API endpoint path.
 * @param options - Fetch request options.
 * @returns Parsed API response.
 */
export async function clientApi<T>(
  path: string,
  options: ClientApiOptions = {},
): Promise<T> {
  const isFormData =
    typeof FormData !== "undefined" && options.body instanceof FormData;

  const response = await fetch(
    `/api${path.startsWith("/") ? path : `/${path}`}`,
    {
      ...options,
      credentials: "same-origin",
      headers: {
        Accept: "application/json",
        ...(!isFormData && options.body
          ? { "Content-Type": "application/json" }
          : {}),
        ...options.headers,
      },
    },
  );

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    const message = result?.message ?? result?.error ?? "خطا در ارتباط با سرور";

    throw new Error(Array.isArray(message) ? message.join("، ") : message);
  }

  return result as T;
}
