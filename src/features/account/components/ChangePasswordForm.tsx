"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, Eye, EyeOff, LoaderCircle, Save } from "lucide-react";

import { useChangePassword } from "../hooks/auth.queries";

/**
 * Identifies the password fields supported by the form.
 */
type PasswordField = "currentPassword" | "newPassword" | "confirmPassword";

/**
 * Provides the authenticated customer's password change form.
 *
 * Password changes are handled through the account authentication hook.
 *
 * @returns Password change form.
 */
export default function ChangePasswordForm() {
  const formRef = useRef<HTMLFormElement>(null);

  const changePasswordMutation = useChangePassword();

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success",
  );

  const [visibleFields, setVisibleFields] = useState<
    Record<PasswordField, boolean>
  >({
    currentPassword: false,
    newPassword: false,
    confirmPassword: false,
  });

  /**
   * Toggles password visibility for the selected field.
   *
   * @param field - Password field to toggle.
   */
  function toggleVisibility(field: PasswordField): void {
    setVisibleFields((current) => ({
      ...current,
      [field]: !current[field],
    }));
  }

  /**
   * Handles password change form submission.
   *
   * @param event - Form submission event.
   */
  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    if (changePasswordMutation.isPending) {
      return;
    }

    const form = event.currentTarget;
    const formData = new FormData(form);

    const currentPassword = String(formData.get("currentPassword") ?? "");

    const newPassword = String(formData.get("newPassword") ?? "");

    const confirmPassword = String(formData.get("confirmPassword") ?? "");

    if (currentPassword.length < 8 || currentPassword.length > 128) {
      setMessageType("error");
      setMessage("رمز عبور فعلی معتبر نیست.");
      return;
    }

    if (newPassword.length < 8 || newPassword.length > 128) {
      setMessageType("error");
      setMessage("رمز عبور جدید باید بین ۸ تا ۱۲۸ کاراکتر باشد.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setMessageType("error");
      setMessage("تکرار رمز عبور با رمز عبور جدید مطابقت ندارد.");
      return;
    }

    if (currentPassword === newPassword) {
      setMessageType("error");
      setMessage("رمز عبور جدید باید با رمز فعلی متفاوت باشد.");
      return;
    }

    setMessage("");

    try {
      await changePasswordMutation.mutateAsync({
        currentPassword,
        newPassword,
      });

      formRef.current?.reset();

      setMessageType("success");
      setMessage("رمز عبور با موفقیت تغییر کرد.");
    } catch (error) {
      setMessageType("error");
      setMessage(
        error instanceof Error ? error.message : "تغییر رمز عبور انجام نشد.",
      );
    }
  }

  const fields: {
    name: PasswordField;
    label: string;
    autoComplete: string;
  }[] = [
    {
      name: "currentPassword",
      label: "رمز عبور فعلی",
      autoComplete: "current-password",
    },
    {
      name: "newPassword",
      label: "رمز عبور جدید",
      autoComplete: "new-password",
    },
    {
      name: "confirmPassword",
      label: "تکرار رمز عبور جدید",
      autoComplete: "new-password",
    },
  ];

  const isSubmitting = changePasswordMutation.isPending;

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <label
              htmlFor={field.name}
              className="block text-sm font-medium text-gray-700"
            >
              {field.label}
            </label>

            <div className="relative">
              <input
                id={field.name}
                name={field.name}
                type={visibleFields[field.name] ? "text" : "password"}
                required
                minLength={8}
                maxLength={128}
                autoComplete={field.autoComplete}
                dir="ltr"
                disabled={isSubmitting}
                className="w-full rounded-xl border border-[#eae9e3] bg-[#fffefb] px-4 py-3 pl-12 text-left text-sm text-gray-800 outline-none transition focus:border-[#123f35] focus:ring-2 focus:ring-[#123f35]/10 disabled:opacity-60"
              />

              <button
                type="button"
                onClick={() => toggleVisibility(field.name)}
                disabled={isSubmitting}
                aria-label={
                  visibleFields[field.name]
                    ? "مخفی کردن رمز عبور"
                    : "نمایش رمز عبور"
                }
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#123f35]"
              >
                {visibleFields[field.name] ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs leading-6 text-gray-500">
        رمز عبور جدید باید حداقل ۸ و حداکثر ۱۲۸ کاراکتر داشته باشد.
      </p>

      {message && (
        <div
          role={messageType === "error" ? "alert" : "status"}
          className={`flex items-start gap-2 rounded-xl p-3 text-sm ${
            messageType === "success"
              ? "bg-[#edf4e9] text-[#123f35]"
              : "bg-red-50 text-red-700"
          }`}
        >
          {messageType === "success" ? (
            <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
          ) : (
            <span className="mt-0.5 shrink-0 font-bold">!</span>
          )}

          <p>{message}</p>
        </div>
      )}

      <div className="flex justify-end border-t border-[#eae9e3] pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1b5144] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <LoaderCircle size={18} className="animate-spin" />
              در حال ذخیره...
            </>
          ) : (
            <>
              <Save size={18} />
              تغییر رمز عبور
            </>
          )}
        </button>
      </div>
    </form>
  );
}
