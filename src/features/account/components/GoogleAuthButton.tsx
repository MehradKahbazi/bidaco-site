import GoogleIcon from "./GoogleIcon";

type GoogleAuthButtonProps = {
  googleAuthUrl?: string;
};

export default function GoogleAuthButton({
  googleAuthUrl,
}: GoogleAuthButtonProps) {
  const className =
    "flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-[#e5e2d9] font-semibold transition";

  if (!googleAuthUrl) {
    return (
      <button
        type="button"
        disabled
        title="آدرس شروع OAuth هنوز از بک‌اند تنظیم نشده است."
        className={`${className} cursor-not-allowed text-gray-400`}
      >
        <GoogleIcon />
        ادامه با گوگل
      </button>
    );
  }

  return (
    <a
      href={googleAuthUrl}
      className={`${className} text-gray-700 hover:bg-gray-50`}
    >
      <GoogleIcon />
      ادامه با گوگل
    </a>
  );
}
