"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { FormEvent } from "react";

import {
  useLoginWithPassword,
  useRegisterWithPassword,
  useRequestOtp,
  useVerifyOtp,
  useGoogleLogin,
} from "@/features/account/hooks/auth.queries";

import type { AuthFormState, AuthMethod } from "../types/auth.types";
import type { AuthMethods } from "../types/auth-api.types";

import AuthHeader from "./AuthHeader";
import AuthUnavailable from "./AuthUnavailable";
import AuthMethodSelector from "./AuthMethodSelector";
import PasswordAuthForm from "./PasswordAuthForm";
import OtpAuthForm from "./OtpAuthForm";
import OtpVerification from "./OtpVerification";
import GoogleAuthButton from "./GoogleAuthButton";
import AuthFooter from "./AuthFooter";

/**
 * Props required by the authentication form.
 */
type AuthFormProps = {
  /** Determines whether the form handles login or registration. */
  mode: "login" | "register";

  /** Authentication methods enabled by the backend. */
  methods: AuthMethods;
};

/**
 * Shared authentication form for customer login and registration.
 *
 * Supports password authentication, OTP authentication, and Google login.
 * Available methods are determined by the backend authentication policy.
 *
 * @param props Authentication mode and enabled authentication methods.
 * @returns Authentication form UI.
 */
export default function AuthForm({ mode, methods }: AuthFormProps) {
  const isRegister = mode === "register";
  const router = useRouter();

  /** Determines whether password authentication is enabled for this mode. */
  const hasPassword = isRegister
    ? methods.passwordRegisterEnabled
    : methods.passwordLoginEnabled;

  /** Determines whether OTP authentication is enabled for this mode. */
  const hasOtp = isRegister
    ? methods.otpRegisterEnabled
    : methods.otpLoginEnabled;

  /** Determines whether Google authentication is enabled for this mode. */
  const hasGoogle = isRegister
    ? methods.googleRegisterEnabled
    : methods.googleLoginEnabled;

  /**
   * Builds the list of selectable authentication methods.
   *
   * Google authentication is handled by its dedicated button and is
   * intentionally excluded from the method selector.
   */
  const availableMethods: AuthMethod[] = [
    ...(hasPassword ? ["password" as const] : []),
    ...(hasOtp ? ["otp" as const] : []),
  ];

  /** Selects the first available method as the initial method. */
  const initialMethod = availableMethods[0] ?? "otp";

  /** Mobile number retained between OTP request and verification. */
  const [mobile, setMobile] = useState("");

  /** Current authentication form state. */
  const [state, setState] = useState<AuthFormState>({
    method: initialMethod,
    step: "details",
    error: "",
  });

  const { method, step, error } = state;

  /** Password login mutation. */
  const loginMutation = useLoginWithPassword();

  /** Password registration mutation. */
  const registerMutation = useRegisterWithPassword();

  /** OTP request mutation. */
  const requestOtpMutation = useRequestOtp();

  /** OTP verification mutation. */
  const verifyOtpMutation = useVerifyOtp();

  /** Google login mutation. */
  const googleMutation = useGoogleLogin();

  /**
   * Indicates whether any authentication request is currently running.
   *
   * Prevents duplicate submissions and method changes during requests.
   */
  const isPending =
    loginMutation.isPending ||
    registerMutation.isPending ||
    requestOtpMutation.isPending ||
    verifyOtpMutation.isPending ||
    googleMutation.isPending;

  /**
   * Updates the authentication error displayed by the form.
   *
   * @param message Error message to display.
   */
  function setError(message: string): void {
    setState((prev) => ({ ...prev, error: message }));
  }

  /**
   * Changes the current authentication step and clears previous errors.
   *
   * @param nextStep Next authentication step.
   */
  function setStep(nextStep: AuthFormState["step"]): void {
    setState((prev) => ({
      ...prev,
      step: nextStep,
      error: "",
    }));
  }

  /**
   * Extracts a readable message from an unknown error.
   *
   * @param error Error returned by an API request or another operation.
   * @returns User-facing error message.
   */
  function getErrorMessage(error: unknown): string {
    if (error instanceof Error) {
      return error.message;
    }

    return "خطایی رخ داد. لطفاً دوباره تلاش کنید.";
  }

  /**
   * Handles authentication request failures.
   *
   * @param error Error returned by the failed operation.
   */
  function handleAuthError(error: unknown): void {
    setError(getErrorMessage(error));
  }

  /**
   * Redirects the user to the account page after successful authentication.
   *
   * The authentication response has already set the HttpOnly cookie,
   * so a separate router refresh is not required.
   */
  function handleAuthSuccess() {
    router.replace("/account");
  }

  /**
   * Changes the selected authentication method.
   *
   * @param nextMethod Authentication method selected by the user.
   */
  function selectMethod(nextMethod: AuthMethod): void {
    if (isPending || !availableMethods.includes(nextMethod)) {
      return;
    }

    setState({
      method: nextMethod,
      step: "details",
      error: "",
    });

    setMobile("");
  }

  /**
   * Handles password login, password registration, and OTP requests.
   *
   * @param event Form submission event.
   */
  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    if (isPending) return;

    setError("");

    const formData = new FormData(event.currentTarget);

    try {
      if (method === "password") {
        if (!hasPassword) return;

        const email = String(formData.get("email") ?? "")
          .trim()
          .toLowerCase();

        const password = String(formData.get("password") ?? "");

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          setError("لطفاً ایمیل معتبر وارد کنید.");
          return;
        }

        if (!password) {
          setError("لطفاً رمز عبور را وارد کنید.");
          return;
        }

        if (isRegister) {
          const firstName = String(formData.get("firstName") ?? "").trim();

          const lastName = String(formData.get("lastName") ?? "").trim();

          if (!firstName || !lastName) {
            setError("نام و نام خانوادگی را وارد کنید.");
            return;
          }

          await registerMutation.mutateAsync({
            email,
            password,
            firstName,
            lastName,
          });
        } else {
          await loginMutation.mutateAsync({
            email,
            password,
          });
        }

        handleAuthSuccess();
        return;
      }

      if (method === "otp") {
        if (!hasOtp) return;

        const submittedMobile = String(formData.get("mobile") ?? "").trim();

        if (!/^09\d{9}$/.test(submittedMobile)) {
          setError("شماره موبایل معتبر نیست.");
          return;
        }

        await requestOtpMutation.mutateAsync({
          mobile: submittedMobile,
        });

        setMobile(submittedMobile);
        setStep("otp");
      }
    } catch (error) {
      handleAuthError(error);
    }
  }

  /**
   * Verifies the OTP entered by the user.
   *
   * @param code Verification code entered by the user.
   */
  async function handleVerifyOtp(code: string): Promise<void> {
    if (isPending || !mobile) return;

    setError("");

    try {
      await verifyOtpMutation.mutateAsync({
        mobile,
        code,
      });

      handleAuthSuccess();
    } catch (error) {
      handleAuthError(error);
    }
  }

  /**
   * Requests another OTP for the currently selected mobile number.
   *
   * @returns True when the OTP request succeeds; otherwise false.
   */
  async function handleResendOtp(): Promise<boolean> {
    if (isPending || !mobile) return false;

    setError("");

    try {
      await requestOtpMutation.mutateAsync({ mobile });
      return true;
    } catch (error) {
      handleAuthError(error);
      return false;
    }
  }

  /**
   * Authenticates the user using a Google credential.
   *
   * @param credential Google ID token credential.
   */
  async function handleGoogleCredential(credential: string): Promise<void> {
    if (isPending || !hasGoogle) return;

    setError("");

    try {
      await googleMutation.mutateAsync({ credential });
      handleAuthSuccess();
    } catch (error) {
      handleAuthError(error);
    }
  }

  /**
   * Handles errors raised while obtaining Google credentials.
   *
   * @param message Error message supplied by the Google login component.
   */
  function handleGoogleError(message: string): void {
    setError(message);
  }

  /**
   * Renders an unavailable state when no authentication method is enabled.
   */
  if (availableMethods.length === 0 && !hasGoogle) {
    return <AuthUnavailable />;
  }

  /** Determines whether the user is currently verifying an OTP. */
  const isOtpVerification = method === "otp" && step === "otp";

  return (
    <div className="mx-auto w-full max-w-md">
      <AuthHeader method={method} step={step} isRegister={isRegister} />

      <div className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-7">
        {step === "details" && (
          <AuthMethodSelector
            method={method}
            hasPassword={hasPassword}
            hasOtp={hasOtp}
            onSelect={selectMethod}
            disabled={isPending}
          />
        )}

        {step === "details" && method === "password" && hasPassword && (
          <PasswordAuthForm
            isRegister={isRegister}
            error={error}
            onSubmit={handleSubmit}
            isPending={isPending}
          />
        )}

        {step === "details" && method === "otp" && hasOtp && (
          <OtpAuthForm
            error={error}
            onSubmit={handleSubmit}
            isPending={isPending}
          />
        )}

        {isOtpVerification && (
          <OtpVerification
            error={error}
            onBack={() => setStep("details")}
            onVerify={handleVerifyOtp}
            onResend={handleResendOtp}
            isVerifying={verifyOtpMutation.isPending}
            isResending={requestOtpMutation.isPending}
          />
        )}

        {hasGoogle && !isOtpVerification && (
          <>
            <div className="my-5 flex items-center gap-3 text-xs text-gray-400">
              <span className="h-px flex-1 bg-[#eae9e3]" />
              یا
              <span className="h-px flex-1 bg-[#eae9e3]" />
            </div>

            <GoogleAuthButton
              onCredential={handleGoogleCredential}
              onError={handleGoogleError}
              isPending={googleMutation.isPending}
            />
          </>
        )}

        {!isOtpVerification && <AuthFooter isRegister={isRegister} />}
      </div>
    </div>
  );
}
