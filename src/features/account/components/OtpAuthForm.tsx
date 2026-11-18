import { ArrowLeft, LoaderCircle } from "lucide-react";
import type { FormEvent } from "react";

/**
 * Props required by the OTP request form.
 */
type OtpAuthFormProps = {
  /** Error message displayed after a failed OTP request. */
  error: string;

  /** Indicates whether an OTP request is currently running. */
  isPending?: boolean;

  /** Handles submission of the mobile number. */
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

/**
 * Collects the mobile number required to request an OTP.
 *
 * Both login and registration use the same form because the backend
 * identifies the OTP authentication flow using the mobile number.
 *
 * @param props OTP form state and submission handler.
 * @returns OTP request form.
 */
export default function OtpAuthForm({
  error,
  onSubmit,
  isPending = false,
}: OtpAuthFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="mobile"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          شماره موبایل
        </label>

        <input
          id="mobile"
          name="mobile"
          type="tel"
          inputMode="numeric"
          dir="ltr"
          required
          autoComplete="tel"
          maxLength={11}
          pattern="09[0-9]{9}"
          placeholder="09123456789"
          disabled={isPending}
          className="h-12 w-full rounded-xl border border-[#e5e2d9] px-3 text-left outline-none transition focus:border-[#123f35] disabled:cursor-not-allowed disabled:bg-gray-50 disabled:opacity-70"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm leading-6 text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isPending}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] font-bold text-white transition hover:bg-[#194f42] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? (
          <>
            <LoaderCircle size={18} className="animate-spin" />
            در حال ارسال کد...
          </>
        ) : (
          <>
            دریافت کد تأیید
            <ArrowLeft size={17} />
          </>
        )}
      </button>
    </form>
  );
}
