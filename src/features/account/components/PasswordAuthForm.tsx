import { ArrowLeft } from "lucide-react";
import type { FormEvent } from "react";

type PasswordAuthFormProps = {
  isRegister: boolean;
  error: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

export default function PasswordAuthForm({
  isRegister,
  error,
  onSubmit,
}: PasswordAuthFormProps) {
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
              required
              autoComplete="given-name"
              className="h-12 w-full rounded-xl border border-[#e5e2d9] px-3 outline-none focus:border-[#123f35]"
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
              required
              autoComplete="family-name"
              className="h-12 w-full rounded-xl border border-[#e5e2d9] px-3 outline-none focus:border-[#123f35]"
            />
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor="username"
          className="mb-2 block text-sm font-medium text-gray-700"
        >
          نام کاربری
        </label>

        <input
          id="username"
          name="username"
          required
          autoComplete="username"
          placeholder="نام کاربری"
          className="h-12 w-full rounded-xl border border-[#e5e2d9] px-3 outline-none focus:border-[#123f35]"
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
          autoComplete={isRegister ? "new-password" : "current-password"}
          placeholder="رمز عبور"
          className="h-12 w-full rounded-xl border border-[#e5e2d9] px-3 outline-none focus:border-[#123f35]"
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
        {isRegister ? "ثبت‌نام" : "ورود"}
        <ArrowLeft size={17} />
      </button>
    </form>
  );
}
