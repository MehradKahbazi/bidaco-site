"use client";

import { useState, type FormEvent } from "react";
import { ArrowLeft, LoaderCircle } from "lucide-react";

type OtpVerificationProps = {
  error: string;
  onBack: () => void;
  onVerify: (code: string) => void | Promise<void>;
  onResend: () => void | Promise<boolean>;
  isVerifying?: boolean;
  isResending?: boolean;
};

export default function OtpVerification({
  error,
  onBack,
  onVerify,
  onResend,
  isVerifying = false,
  isResending = false,
}: OtpVerificationProps) {
  const [code, setCode] = useState("");
  const [validationError, setValidationError] = useState("");

  const isPending = isVerifying || isResending;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isPending) return;

    const normalizedCode = code.replace(/\D/g, "").slice(0, 6);

    if (!/^\d{6}$/.test(normalizedCode)) {
      setValidationError("لطفاً کد تأیید ۶ رقمی را وارد کنید.");
      return;
    }

    setValidationError("");
    void onVerify(normalizedCode);
  }

  async function handleResend() {
    if (isPending) return;

    setValidationError("");

    const success = await onResend();

    if (success) {
      setCode("");
    }
  }

  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="verificationCode"
            className="mb-2 block text-sm font-medium text-gray-700"
          >
            کد تأیید ۶ رقمی
          </label>

          <input
            id="verificationCode"
            name="otp"
            type="text"
            inputMode="numeric"
            dir="ltr"
            autoComplete="one-time-code"
            maxLength={6}
            required
            value={code}
            onChange={(event) => {
              const value = event.target.value.replace(/\D/g, "").slice(0, 6);

              setCode(value);
              setValidationError("");
            }}
            disabled={isPending}
            placeholder="------"
            className="h-12 w-full rounded-xl border border-[#e5e2d9] px-3 text-center text-xl tracking-[0.5em] outline-none transition focus:border-[#123f35] disabled:cursor-not-allowed disabled:bg-gray-50"
          />
        </div>

        {(validationError || error) && (
          <p role="alert" className="text-sm leading-6 text-red-600">
            {validationError || error}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending || code.length !== 6}
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] font-bold text-white transition hover:bg-[#194f42] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isVerifying ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              در حال بررسی...
            </>
          ) : (
            <>
              تأیید کد
              <ArrowLeft size={17} />
            </>
          )}
        </button>
      </form>

      <button
        type="button"
        onClick={() => void handleResend()}
        disabled={isPending}
        className="flex w-full items-center justify-center gap-2 text-sm font-semibold text-[#123f35] hover:underline disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isResending && <LoaderCircle size={15} className="animate-spin" />}
        {isResending ? "در حال ارسال..." : "ارسال مجدد کد"}
      </button>

      <button
        type="button"
        onClick={onBack}
        disabled={isPending}
        className="w-full text-sm text-gray-500 hover:text-gray-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        تغییر شماره موبایل
      </button>
    </div>
  );
}
