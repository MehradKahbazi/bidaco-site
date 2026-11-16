type ClientApiOptions = RequestInit;

export async function clientApi<T>(
  path: string,
  options: ClientApiOptions = {},
): Promise<T> {
  const response = await fetch(
    `/api${path.startsWith("/") ? path : `/${path}`}`,
    {
      ...options,
      credentials: "same-origin",
      headers: {
        Accept: "application/json",
        ...(options.body ? { "Content-Type": "application/json" } : {}),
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
