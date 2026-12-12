import { clientApi } from "@/lib/api/client";

import type {
  ApiEnvelope,
  AuthMethods,
  AuthResult,
  GoogleLoginInput,
  LoginPasswordInput,
  RegisterPasswordInput,
  RequestOtpInput,
  VerifyOtpInput,
  AuthUser,
  ChangePasswordResult,
  ChangePasswordInput,
  PasswordStatus,
  SetPasswordInput,
  SetPasswordResult,
} from "../types/auth-api.types";

/**
 * Centralized React Query keys for authentication-related queries.
 *
 * Using a shared key structure allows authentication queries to be
 * invalidated or updated consistently after login, registration, and logout.
 *
 * @example
 * authKeys.all
 * authKeys.methods()
 * authKeys.me()
 */
export const authKeys = {
  /**
   * Root key for all authentication queries.
   */
  all: ["auth"] as const,

  /**
   * Query key for available authentication methods.
   *
   * @returns Authentication methods query key.
   */
  methods: () => [...authKeys.all, "methods"] as const,

  /**
   * Query key for the currently authenticated user.
   *
   * @returns Current user query key.
   */
  me: () => [...authKeys.all, "me"] as const,
};

/**
 * Retrieves the authentication methods enabled by the backend.
 *
 * The returned configuration determines which authentication options
 * should be displayed in the login and registration forms.
 *
 * @returns Enabled and disabled authentication methods.
 */
export async function getAuthMethods(): Promise<AuthMethods> {
  const response = await clientApi<ApiEnvelope<AuthMethods>>("/auth/methods");

  return response.data;
}

/**
 * Retrieves the currently authenticated user's information.
 *
 * The request is sent through the Next.js BFF. The access token is stored
 * in an HttpOnly cookie and is not accessible to browser JavaScript.
 *
 * The BFF response has the following structure:
 *
 * {
 *   success: true,
 *   data: {
 *     user: AuthUser
 *   },
 *   meta: null
 * }
 *
 * @returns The authenticated user's public profile.
 */
export async function getCurrentUser(): Promise<AuthUser> {
  const response = await clientApi<ApiEnvelope<{ user: AuthUser }>>("/auth/me");

  return response.data.user;
}

/**
 * Authenticates a user using email and password.
 *
 * The request is handled by the Next.js BFF. On successful authentication,
 * the BFF stores the access token in an HttpOnly cookie and returns
 * the authenticated user's public information.
 *
 * @param input Email address and password.
 * @returns Authentication result containing the authenticated user.
 */
export async function loginWithPassword(
  input: LoginPasswordInput,
): Promise<ApiEnvelope<AuthResult>> {
  return clientApi<ApiEnvelope<AuthResult>>("/auth/login", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

/**
 * Registers a new customer using email and password.
 *
 * Public registration does not allow the client to select an account role.
 * The backend is responsible for assigning the default CUSTOMER role.
 *
 * On successful registration, the BFF stores the access token in an
 * HttpOnly cookie.
 *
 * @param input Registration information including email, password,
 * and optional first and last names.
 * @returns Authentication result containing the newly created user.
 */
export async function registerWithPassword(
  input: RegisterPasswordInput,
): Promise<ApiEnvelope<AuthResult>> {
  return clientApi<ApiEnvelope<AuthResult>>("/auth/register", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

/**
 * Requests a one-time password for the supplied mobile number.
 *
 * This operation does not authenticate the user. It only requests
 * an OTP code that must subsequently be verified.
 *
 * @param input Mobile number for which the OTP should be generated.
 * @returns Backend response containing the OTP request result.
 */
export async function requestOtp(
  input: RequestOtpInput,
): Promise<ApiEnvelope<unknown>> {
  return clientApi<ApiEnvelope<unknown>>("/auth/otp/request", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

/**
 * Verifies an OTP code and completes the corresponding authentication flow.
 *
 * Depending on the OTP purpose, the backend either authenticates an existing
 * customer or completes a new customer registration.
 *
 * On successful verification, the BFF stores the access token in an
 * HttpOnly cookie and returns the authenticated user's public information.
 *
 * @param input Mobile number and received OTP code.
 * @returns Authentication result containing the authenticated user.
 */
export async function verifyOtp(
  input: VerifyOtpInput,
): Promise<ApiEnvelope<AuthResult>> {
  return clientApi<ApiEnvelope<AuthResult>>("/auth/otp/verify", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

/**
 * Authenticates a user using a Google credential.
 *
 * The backend verifies the Google credential and either authenticates
 * an existing linked account or creates a new customer account when
 * Google registration is enabled.
 *
 * On successful authentication, the BFF stores the access token
 * in an HttpOnly cookie.
 *
 * @param input Google credential obtained from the Google authentication flow.
 * @returns Authentication result containing the authenticated user.
 */
export async function loginWithGoogle(
  input: GoogleLoginInput,
): Promise<ApiEnvelope<AuthResult>> {
  return clientApi<ApiEnvelope<AuthResult>>("/auth/google", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

/**
 * Logs out the currently authenticated user.
 *
 * The request is handled by the Next.js BFF, which clears the
 * authentication cookie.
 *
 * @returns Backend logout response.
 */
export async function logout(): Promise<ApiEnvelope<null>> {
  return clientApi<ApiEnvelope<null>>("/auth/logout", {
    method: "POST",
  });
}

/**
 * Changes the password of the currently authenticated user.
 *
 * The request is sent through the Next.js BFF. The access token
 * is read server-side from the HttpOnly authentication cookie.
 *
 * @param input - Current and new password values.
 * @returns Password change confirmation.
 */
export async function changePassword(
  input: ChangePasswordInput,
): Promise<ApiEnvelope<ChangePasswordResult>> {
  return clientApi<ApiEnvelope<ChangePasswordResult>>("/auth/password/change", {
    method: "PATCH",
    body: JSON.stringify(input),
  });
}

/**
 * Retrieves whether the authenticated user has a password configured.
 *
 * @returns Password configuration status.
 */
export async function getPasswordStatus(): Promise<PasswordStatus> {
  const response = await clientApi<ApiEnvelope<PasswordStatus>>(
    "/auth/password/status",
  );

  return response.data;
}

/**
 * Sets the first password for the authenticated user.
 *
 * @param input - New password data.
 * @returns Password configuration confirmation.
 */
export async function setPassword(
  input: SetPasswordInput,
): Promise<ApiEnvelope<SetPasswordResult>> {
  return clientApi<ApiEnvelope<SetPasswordResult>>("/auth/password/set", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
