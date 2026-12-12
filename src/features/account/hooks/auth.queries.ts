"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import {
  authKeys,
  getAuthMethods,
  getCurrentUser,
  loginWithPassword,
  registerWithPassword,
  requestOtp,
  verifyOtp,
  loginWithGoogle,
  logout,
  changePassword,
  getPasswordStatus,
  setPassword,
} from "../api/auth.api";

import type {
  ChangePasswordInput,
  GoogleLoginInput,
  LoginPasswordInput,
  RegisterPasswordInput,
  RequestOtpInput,
  SetPasswordInput,
  VerifyOtpInput,
} from "../types/auth-api.types";

/**
 * Retrieves the authentication methods enabled by the backend.
 *
 * The returned configuration is used by authentication forms to determine
 * which login and registration methods should be available to the user.
 *
 * The result is cached for five minutes to avoid unnecessary requests
 * while navigating between authentication pages.
 *
 * @returns React Query result containing the available authentication methods.
 */
export function useAuthMethods() {
  return useQuery({
    queryKey: authKeys.methods(),
    queryFn: getAuthMethods,
    staleTime: 5 * 60 * 1000,
  });
}

/**
 * Retrieves the currently authenticated user.
 *
 * The current user is fetched through the Next.js BFF, which reads the
 * authentication token from the HttpOnly cookie on the server.
 *
 * Automatic retries are disabled because authentication failures,
 * such as an expired or missing token, should not trigger repeated requests.
 *
 * @param enabled Determines whether the query should execute automatically.
 * Defaults to true.
 * @returns React Query result containing the authenticated user.
 */
export function useCurrentUser(enabled = true) {
  return useQuery({
    queryKey: authKeys.me(),
    queryFn: getCurrentUser,
    enabled,
    retry: false,
    staleTime: 60 * 1000,
  });
}

/**
 * Authenticates a user using email and password.
 *
 * After successful authentication, the authenticated user is stored
 * in the current-user query cache so that client components can access
 * the updated authentication state without an additional request.
 *
 * @returns React Query mutation for password-based login.
 */
export function useLoginWithPassword() {
  const queryClient = useQueryClient();

  return useMutation({
    /**
     * Sends the password login request to the authentication API.
     *
     * @param input Email address and password.
     * @returns Authentication response.
     */
    mutationFn: (input: LoginPasswordInput) => loginWithPassword(input),

    /**
     * Updates the current-user cache after successful authentication.
     *
     * @param response Successful authentication response.
     */
    onSuccess: (response) => {
      queryClient.setQueryData(authKeys.me(), response.data.user);
    },
  });
}

/**
 * Registers a new customer using email and password.
 *
 * After successful registration, the authenticated user is stored
 * in the current-user query cache.
 *
 * The backend remains responsible for assigning the default CUSTOMER role.
 *
 * @returns React Query mutation for password-based registration.
 */
export function useRegisterWithPassword() {
  const queryClient = useQueryClient();

  return useMutation({
    /**
     * Sends the password registration request to the authentication API.
     *
     * @param input Registration information.
     * @returns Authentication response.
     */
    mutationFn: (input: RegisterPasswordInput) => registerWithPassword(input),

    /**
     * Updates the current-user cache after successful registration.
     *
     * @param response Successful registration response.
     */
    onSuccess: (response) => {
      queryClient.setQueryData(authKeys.me(), response.data.user);
    },
  });
}

/**
 * Requests a one-time password for a mobile number.
 *
 * This mutation only requests an OTP code and does not authenticate
 * the user or update the current-user query cache.
 *
 * @returns React Query mutation for requesting an OTP.
 */
export function useRequestOtp() {
  return useMutation({
    /**
     * Sends an OTP request to the authentication API.
     *
     * @param input Mobile number for OTP delivery.
     * @returns OTP request response.
     */
    mutationFn: (input: RequestOtpInput) => requestOtp(input),
  });
}

/**
 * Verifies an OTP code and completes the authentication flow.
 *
 * Depending on the OTP purpose, the backend authenticates an existing
 * customer or completes a new customer registration.
 *
 * After successful verification, the authenticated user is stored
 * in the current-user query cache.
 *
 * @returns React Query mutation for OTP verification.
 */
export function useVerifyOtp() {
  const queryClient = useQueryClient();

  return useMutation({
    /**
     * Sends the OTP verification request to the authentication API.
     *
     * @param input Mobile number and OTP code.
     * @returns Authentication response.
     */
    mutationFn: (input: VerifyOtpInput) => verifyOtp(input),

    /**
     * Updates the current-user cache after successful OTP verification.
     *
     * @param response Successful authentication response.
     */
    onSuccess: (response) => {
      queryClient.setQueryData(authKeys.me(), response.data.user);
    },
  });
}

/**
 * Authenticates a user using Google credentials.
 *
 * After successful authentication, the authenticated user is stored
 * in the current-user query cache.
 *
 * @returns React Query mutation for Google authentication.
 */
export function useGoogleLogin() {
  const queryClient = useQueryClient();

  return useMutation({
    /**
     * Sends the Google credential to the authentication API.
     *
     * @param input Google authentication credential.
     * @returns Authentication response.
     */
    mutationFn: (input: GoogleLoginInput) => loginWithGoogle(input),

    /**
     * Updates the current-user cache after successful Google login.
     *
     * @param response Successful authentication response.
     */
    onSuccess: (response) => {
      queryClient.setQueryData(authKeys.me(), response.data.user);
    },
  });
}

/**
 * Logs out the currently authenticated user.
 *
 * After the backend confirms logout, the entire React Query cache
 * is cleared to prevent user-specific cached data from remaining
 * available after the authentication cookie is removed.
 *
 * @returns React Query mutation for logout.
 */
export function useLogout() {
  const queryClient = useQueryClient();

  return useMutation({
    /**
     * Sends the logout request to the authentication API.
     *
     * @returns Logout response.
     */
    mutationFn: logout,

    /**
     * Clears all cached queries and mutations after successful logout.
     */
    onSuccess: () => {
      queryClient.clear();
    },
  });
}

/**
 * Changes the authenticated user's password.
 *
 * @returns React Query mutation for changing the account password.
 */
export function useChangePassword() {
  return useMutation({
    /**
     * Sends the password change request to the authentication API.
     *
     * @param input - Current and new password values.
     * @returns Password change response.
     */
    mutationFn: (input: ChangePasswordInput) => changePassword(input),
  });
}

/**
 * Retrieves the authenticated user's password configuration status.
 *
 * @returns React Query result containing the password status.
 */
export function usePasswordStatus() {
  return useQuery({
    queryKey: [...authKeys.all, "password-status"],
    queryFn: getPasswordStatus,
    retry: false,
    staleTime: 60 * 1000,
  });
}

/**
 * Sets the first password for the authenticated user.
 *
 * @returns React Query mutation for configuring password authentication.
 */
export function useSetPassword() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: SetPasswordInput) => setPassword(input),

    onSuccess: () => {
      queryClient.setQueryData([...authKeys.all, "password-status"], {
        hasPassword: true,
      });
    },
  });
}
