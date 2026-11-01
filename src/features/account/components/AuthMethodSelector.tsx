import type { AuthMethod } from "../types/auth.types";

type AuthMethodSelectorProps = {
  method: AuthMethod;
  hasPassword: boolean;
  hasOtp: boolean;
  onSelect: (method: AuthMethod) => void;
};

export default function AuthMethodSelector({
  method,
  hasPassword,
  hasOtp,
  onSelect,
}: AuthMethodSelectorProps) {
  if (!hasPassword && !hasOtp) {
    return null;
  }

  return (
    <div className="mb-6 grid grid-cols-2 gap-2">
      {hasPassword && (
        <button
          type="button"
          onClick={() => onSelect("password")}
          aria-pressed={method === "password"}
          className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
            method === "password"
              ? "border-[#123f35] bg-[#edf4e9] text-[#123f35]"
              : "border-[#e5e2d9] text-gray-600 hover:bg-gray-50"
          }`}
        >
          رمز عبور
        </button>
      )}

      {hasOtp && (
        <button
          type="button"
          onClick={() => onSelect("otp")}
          aria-pressed={method === "otp"}
          className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
            method === "otp"
              ? "border-[#123f35] bg-[#edf4e9] text-[#123f35]"
              : "border-[#e5e2d9] text-gray-600 hover:bg-gray-50"
          }`}
        >
          کد پیامکی
        </button>
      )}
    </div>
  );
}
