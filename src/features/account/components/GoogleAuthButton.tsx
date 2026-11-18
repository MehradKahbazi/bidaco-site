"use client";

import { GoogleLogin } from "@react-oauth/google";
import GoogleIcon from "./GoogleIcon";

/**
 * Props required by the Google authentication button.
 */
type GoogleAuthButtonProps = {
  /** Called when Google returns a valid credential. */
  onCredential: (credential: string) => void | Promise<void>;

  /** Called when Google authentication fails before credential submission. */
  onError: (message: string) => void;

  /** Indicates whether authentication is currently running. */
  isPending?: boolean;
};

/**
 * Renders the Google authentication button.
 *
 * Uses Google Identity Services through the React OAuth package.
 * The returned credential is passed to the parent component, which
 * sends it to the backend authentication endpoint.
 *
 * @param props Google authentication callbacks and loading state.
 * @returns Google login button or a disabled fallback.
 */
export default function GoogleAuthButton({
  onCredential,
  onError,
  isPending = false,
}: GoogleAuthButtonProps) {
  /** Public Google OAuth client ID configured through environment variables. */
  const clientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  /** Prevents displaying a non-functional Google login button without configuration. */
  if (!clientId) {
    return (
      <button
        type="button"
        disabled
        title="تنظیمات ورود با گوگل کامل نشده است."
        className="flex h-12 w-full cursor-not-allowed items-center justify-center gap-3 rounded-xl border border-[#e5e2d9] font-semibold text-gray-400"
      >
        <GoogleIcon />
        ادامه با گوگل
      </button>
    );
  }

  return (
    <div
      className={`relative flex min-h-12 w-full items-center justify-center ${
        isPending ? "pointer-events-none opacity-50" : ""
      }`}
    >
      <div className="flex w-full justify-center">
        <GoogleLogin
          onSuccess={(response) => {
            if (response.credential) {
              void onCredential(response.credential);
              return;
            }

            onError("دریافت اطلاعات ورود از گوگل ناموفق بود.");
          }}
          onError={() => {
            onError("ورود با گوگل ناموفق بود. لطفاً دوباره تلاش کنید.");
          }}
          useOneTap={false}
          text="continue_with"
          shape="rectangular"
          theme="outline"
          size="large"
          width={320}
        />
      </div>

      {isPending && (
        <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-white/70 text-sm font-medium text-gray-600">
          در حال ورود...
        </div>
      )}
    </div>
  );
}
