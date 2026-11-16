import "server-only";

import type { ApiResponse } from "./types";

const API_BASE_URL = process.env.API_BASE_URL;

if (!API_BASE_URL) {
  throw new Error("API_BASE_URL is not configured");
}

type ServerApiOptions = RequestInit & {
  token?: string;
};

export async function serverApi<T>(
  path: string,
  options: ServerApiOptions = {},
): Promise<T> {
  const { token, headers, ...requestOptions } = options;

  const response = await fetch(
    `${API_BASE_URL}${path.startsWith("/") ? path : `/${path}`}`,
    {
      ...requestOptions,
      headers: {
        Accept: "application/json",
        ...(requestOptions.body ? { "Content-Type": "application/json" } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...headers,
      },
      cache: "no-store",
    },
  );

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    const message = result?.message ?? result?.error ?? "خطا در ارتباط با سرور";

    throw new Error(Array.isArray(message) ? message.join("، ") : message);
  }

  const envelope = result as ApiResponse<T>;

  return envelope.data;
}
