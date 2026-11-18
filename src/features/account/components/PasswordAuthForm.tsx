import { ArrowLeft, LoaderCircle } from "lucide-react";
import type { FormEvent } from "react";

type PasswordAuthFormProps = {
  isRegister: boolean;
  error: string;
  isPending?: boolean;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export default function PasswordAuthForm({
  isRegister,
  error,
  isPending = false,
  onSubmit,
}: PasswordAuthFormProps) {
  const inputClassName =
    "h-12 w-full rounded-xl border border-[#e5e2d9] px-3 outline-none transition focus:border-[#123f35] focus:ring-2 focus:ring-[#123f35]/10 disabled:cursor-not-allowed disabled:bg-gray-50 disabled:opacity-70";

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {isRegister && (
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="passwordFirstName"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              نام
            </label>

            <input
              id="passwordFirstName"
              name="firstName"
              type="text"
              required
              autoComplete="given-name"
              disabled={isPending}
              className={inputClassName}
            />
          </div>

          <div>
            <label
              htmlFor="passwordLastName"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              نام خانوادگی
            </label>

            <input
              id="passwordLastName"
              name="lastName"
              type="text"
              required
              autoComplete="family-name"
              disabled={isPending}
              className={inputClassName}
            />
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor="email"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          ایمیل
        </label>

        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          required
          disabled={isPending}
          placeholder="example@email.com"
          dir="ltr"
          className={`${inputClassName} text-left`}
        />
      </div>

      <div>
        <label
          htmlFor="password"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          رمز عبور
        </label>

        <input
          id="password"
          name="password"
          type="password"
          required
          disabled={isPending}
          autoComplete={isRegister ? "new-password" : "current-password"}
          placeholder="رمز عبور"
          dir="ltr"
          className={inputClassName}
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
            {isRegister ? "در حال ثبت‌نام..." : "در حال ورود..."}
          </>
        ) : (
          <>
            {isRegister ? "ثبت‌نام" : "ورود"}
            <ArrowLeft size={17} />
          </>
        )}
      </button>
    </form>
  );
}
