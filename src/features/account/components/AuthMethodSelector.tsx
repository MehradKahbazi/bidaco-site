import type { AuthMethod } from "../types/auth.types";

/**
 * Props required by the authentication method selector.
 */
type AuthMethodSelectorProps = {
  /** Currently selected authentication method. */
  method: AuthMethod;

  /** Determines whether password authentication is available. */
  hasPassword: boolean;

  /** Determines whether OTP authentication is available. */
  hasOtp: boolean;

  /** Callback invoked when the user selects another method. */
  onSelect: (method: AuthMethod) => void;

  /** Disables method selection while an authentication request is pending. */
  disabled?: boolean;
};

/**
 * Displays the available authentication methods.
 *
 * The selector is hidden when fewer than two methods are available.
 * Google authentication is handled separately by GoogleAuthButton.
 *
 * @param props Available methods and selection callbacks.
 * @returns Authentication method selector or null.
 */
export default function AuthMethodSelector({
  method,
  hasPassword,
  hasOtp,
  onSelect,
  disabled = false,
}: AuthMethodSelectorProps) {
  /**
   * Builds the list of authentication methods available to the user.
   */
  const availableMethods = [
    ...(hasPassword ? [{ id: "password" as const, label: "رمز عبور" }] : []),
    ...(hasOtp ? [{ id: "otp" as const, label: "کد پیامکی" }] : []),
  ];

  /** No selector is needed when only one method is available. */
  if (availableMethods.length < 2) {
    return null;
  }

  return (
    <div
      className="mb-6 grid grid-cols-2 gap-2"
      role="group"
      aria-label="انتخاب روش ورود"
    >
      {availableMethods.map((item) => {
        /** Determines whether this method is currently selected. */
        const isActive = method === item.id;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect(item.id)}
            disabled={disabled}
            aria-pressed={isActive}
            className={`rounded-xl border px-3 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
              isActive
                ? "border-[#123f35] bg-[#edf4e9] text-[#123f35]"
                : "border-[#e5e2d9] text-gray-600 hover:bg-gray-50"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
