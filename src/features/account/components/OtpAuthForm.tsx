import { ArrowLeft } from "lucide-react";
import type { FormEvent } from "react";

type OtpAuthFormProps = {
  isRegister: boolean;
  error: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export default function OtpAuthForm({
  isRegister,
  error,
  onSubmit,
}: OtpAuthFormProps) {
  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {isRegister && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="otpFirstName"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              نام
            </label>

            <input
              id="otpFirstName"
              name="firstName"
              required
              autoComplete="given-name"
              className="h-12 w-full rounded-xl border border-[#e5e2d9] px-3 outline-none focus:border-[#123f35]"
            />
          </div>

          <div>
            <label
              htmlFor="otpLastName"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              نام خانوادگی
            </label>

            <input
              id="otpLastName"
              name="lastName"
              required
              autoComplete="family-name"
              className="h-12 w-full rounded-xl border border-[#e5e2d9] px-3 outline-none focus:border-[#123f35]"
            />
          </div>
        </div>
      )}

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
          className="h-12 w-full rounded-xl border border-[#e5e2d9] px-3 text-left outline-none focus:border-[#123f35]"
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
        دریافت کد تأیید
        <ArrowLeft size={17} />
      </button>
    </form>
  );
}
