import { getCurrentUser } from "@/lib/api/auth-bff";

/**
 * Returns the currently authenticated user's information.
 *
 * The access token is read server-side from the HttpOnly authentication
 * cookie and is never exposed to browser JavaScript.
 *
 * @returns Authenticated user response or an HTTP 401/other error response.
 */
export async function GET() {
  return getCurrentUser();
}
