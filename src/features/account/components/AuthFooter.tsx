import Link from "next/link";

type AuthFooterProps = {
  isRegister: boolean;
};

export default function AuthFooter({ isRegister }: AuthFooterProps) {
  return (
    <>
      <div className="mt-6 border-t border-[#eae9e3] pt-5 text-center text-sm text-gray-500">
        {isRegister ? "قبلاً حساب ساخته‌اید؟" : "هنوز حساب کاربری ندارید؟"}{" "}
        <Link
          href={isRegister ? "/login" : "/register"}
          className="font-bold text-[#123f35] hover:underline"
        >
          {isRegister ? "وارد شوید" : "ثبت‌نام کنید"}
        </Link>
      </div>

      <p className="mt-5 text-center text-xs leading-6 text-gray-400">
        با ادامه فرایند، قوانین و شرایط استفاده از فروشگاه را می‌پذیرید.
      </p>
    </>
  );
}
