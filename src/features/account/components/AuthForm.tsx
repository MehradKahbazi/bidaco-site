"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import type { AuthFormState, AuthMethod } from "../types/auth.types";

import AuthHeader from "./AuthHeader";
import AuthUnavailable from "./AuthUnavailable";
import AuthMethodSelector from "./AuthMethodSelector";
import PasswordAuthForm from "./PasswordAuthForm";
import OtpAuthForm from "./OtpAuthForm";
import OtpVerification from "./OtpVerification";
import GoogleAuthButton from "./GoogleAuthButton";
import AuthFooter from "./AuthFooter";

type AuthFormProps = {
  mode: "login" | "register";
  enabledMethods: AuthMethod[];
  googleAuthUrl?: string;
};

export default function AuthForm({
  mode,
  enabledMethods,
  googleAuthUrl,
}: AuthFormProps) {
  const isRegister = mode === "register";
  const initialMethod =
    enabledMethods.find((item) => item !== "google") ??
    enabledMethods[0] ??
    "otp";

  const [state, setState] = useState<AuthFormState>({
    method: initialMethod,
    step: "details",
    error: "",
  });

  const { method, step, error } = state;

  const hasPassword = enabledMethods.includes("password");
  const hasOtp = enabledMethods.includes("otp");
  const hasGoogle = enabledMethods.includes("google");

  function selectMethod(nextMethod: AuthMethod) {
    setState((prev) => ({
      ...prev,
      method: nextMethod,
      step: "details",
      error: "",
    }));
  }

  function setError(error: string) {
    setState((prev) => ({ ...prev, error }));
  }

  function setStep(nextStep: AuthFormState["step"]) {
    setState((prev) => ({
      ...prev,
      step: nextStep,
      error: "",
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    setError("");

    if (method === "password") {
      const username = String(formData.get("username") ?? "").trim();
      const password = String(formData.get("password") ?? "");
      const firstName = String(formData.get("firstName") ?? "").trim();
      const lastName = String(formData.get("lastName") ?? "").trim();

      if (!username || !password) {
        setError("نام کاربری و رمز عبور را وارد کنید.");
        return;
      }

      if (isRegister && (!firstName || !lastName)) {
        setError("نام و نام خانوادگی را وارد کنید.");
        return;
      }

      setError(
        isRegister
          ? "ثبت‌نام با رمز عبور تا زمان اتصال به API فعال نیست."
          : "ورود با رمز عبور تا زمان اتصال به API فعال نیست.",
      );

      return;
    }

    if (method === "otp" && step === "details") {
      const mobile = String(formData.get("mobile") ?? "").trim();
      const firstName = String(formData.get("firstName") ?? "").trim();
      const lastName = String(formData.get("lastName") ?? "").trim();

      if (!/^09\d{9}$/.test(mobile)) {
        setError("شماره موبایل باید ۱۱ رقم و با 09 شروع شود.");
        return;
      }

      if (isRegister && (!firstName || !lastName)) {
        setError("نام و نام خانوادگی را وارد کنید.");
        return;
      }

      // TODO: درخواست ارسال OTP به API
      setStep("otp");
    }
  }

  if (enabledMethods.length === 0) {
    return <AuthUnavailable />;
  }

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
          />
        )}

        {step === "details" && method === "password" && (
          <PasswordAuthForm
            isRegister={isRegister}
            error={error}
            onSubmit={handleSubmit}
          />
        )}

        {step === "details" && method === "otp" && (
          <OtpAuthForm
            isRegister={isRegister}
            error={error}
            onSubmit={handleSubmit}
          />
        )}

        {isOtpVerification && (
          <OtpVerification
            error={error}
            onBack={() => setStep("details")}
            onVerify={async (_code) => {
              // TODO: ارسال کد به API تأیید OTP
              setError("تأیید کد تا زمان اتصال به API فعال نیست.");
            }}
            onResend={async () => {
              // TODO: درخواست ارسال مجدد OTP به API
              setError("ارسال مجدد پیامک تا زمان اتصال به API فعال نیست.");
              return false;
            }}
          />
        )}

        {hasGoogle && !isOtpVerification && (
          <>
            <div className="my-5 flex items-center gap-3 text-xs text-gray-400">
              <span className="h-px flex-1 bg-[#eae9e3]" />
              یا
              <span className="h-px flex-1 bg-[#eae9e3]" />
            </div>

            <GoogleAuthButton googleAuthUrl={googleAuthUrl} />
          </>
        )}

        {!isOtpVerification && <AuthFooter isRegister={isRegister} />}
      </div>
    </div>
  );
}
