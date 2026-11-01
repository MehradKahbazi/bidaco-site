"use client";

import { ArrowLeft } from "lucide-react";
import type { FormEvent } from "react";

type OtpVerificationProps = {
  error: string;
  onBack: () => void;
  onVerify: (code: string) => void | Promise<void>;
  onResend: () => void | Promise<boolean>;
};

export default function OtpVerification({
  error,
  onBack,
  onVerify,
  onResend,
}: OtpVerificationProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const code = String(formData.get("otp") ?? "").trim();

    if (!/^\d{6}$/.test(code)) {
      return;
    }

    void onVerify(code);
  }

  async function handleResend() {
    await onResend();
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
            pattern="[0-9]{6}"
            required
            placeholder="------"
            className="h-12 w-full rounded-xl border border-[#e5e2d9] px-3 text-center text-xl tracking-[0.5em] outline-none focus:border-[#123f35]"
          />
        </div>

        {error && (
          <p role="alert" className="text-sm leading-6 text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] font-bold text-white transition hover:bg-[#194f42]"
        >
          تأیید کد
          <ArrowLeft size={17} />
        </button>
      </form>

      <button
        type="button"
        onClick={() => void handleResend()}
        className="w-full text-sm font-semibold text-[#123f35] hover:underline"
      >
        ارسال مجدد کد
      </button>

      <button
        type="button"
        onClick={onBack}
        className="w-full text-sm text-gray-500 hover:text-gray-800"
      >
        تغییر شماره موبایل
      </button>
    </div>
  );
}
