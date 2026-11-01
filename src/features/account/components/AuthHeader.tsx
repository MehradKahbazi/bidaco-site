import { ShieldCheck } from "lucide-react";
import type { AuthMethod, AuthStep } from "../types/auth.types";

type AuthHeaderProps = {
  method: AuthMethod;
  step: AuthStep;
  isRegister: boolean;
};

export default function AuthHeader({
  method,
  step,
  isRegister,
}: AuthHeaderProps) {
  const isOtpVerification = method === "otp" && step === "otp";

  const title = isOtpVerification
    ? "تأیید شماره موبایل"
    : isRegister
      ? "ساخت حساب کاربری"
      : "ورود به حساب کاربری";

  const description = isOtpVerification
    ? "کد تأیید ارسال‌شده را وارد کنید."
    : "روش ورود دلخواه خود را انتخاب کنید.";

  return (
    <div className="mb-8 text-center">
      <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-[#edf4e9] text-[#123f35]">
        <ShieldCheck size={28} />
      </div>

      <h1 className="text-2xl font-bold text-gray-900">{title}</h1>

      <p className="mt-3 text-sm leading-7 text-gray-500">{description}</p>
    </div>
  );
}
