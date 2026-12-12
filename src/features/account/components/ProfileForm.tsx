"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, LoaderCircle, Save } from "lucide-react";

import { useUpdateProfile } from "../hooks/profile.queries";

import type {
  UpdatedProfile,
  UpdateProfileInput,
} from "../types/profile-api.types";

/**
 * Represents the initial profile fields displayed in the form.
 */
type ProfileFormProps = {
  initialData: {
    firstName: string;
    lastName: string;
    mobile: string;
    email: string;
  };
};

/**
 * Represents the editable profile form values.
 */
type ProfileFormValues = {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
};

/**
 * Provides the authenticated customer's profile editing form.
 *
 * Profile updates are handled through the account API and React Query hook.
 * The current-user cache is synchronized after a successful update.
 *
 * @param props - Initial profile information.
 * @returns Customer profile editing form.
 */
export default function ProfileForm({ initialData }: ProfileFormProps) {
  const updateProfileMutation = useUpdateProfile();

  const [values, setValues] = useState<ProfileFormValues>(initialData);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success",
  );

  /**
   * Updates a single profile field.
   *
   * @param field - Profile field to update.
   * @param value - New field value.
   */
  function handleFieldChange(
    field: keyof ProfileFormValues,
    value: string,
  ): void {
    setValues((current) => ({
      ...current,
      [field]: value,
    }));

    setMessage("");
  }

  /**
   * Updates form values using the latest backend response.
   *
   * @param profile - Updated profile returned by the backend.
   */
  function synchronizeForm(profile: UpdatedProfile): void {
    setValues({
      firstName: profile.firstName ?? "",
      lastName: profile.lastName ?? "",
      mobile: profile.mobile ?? "",
      email: profile.email ?? "",
    });
  }

  /**
   * Handles profile submission.
   *
   * @param event - Form submission event.
   * @returns Promise resolved after the update request completes.
   */
  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    if (updateProfileMutation.isPending) {
      return;
    }

    const firstName = values.firstName.trim();
    const lastName = values.lastName.trim();
    const mobile = values.mobile.trim();
    const email = values.email.trim().toLowerCase();

    if (!firstName || !lastName) {
      setMessageType("error");
      setMessage("نام و نام خانوادگی را وارد کنید.");
      return;
    }

    const payload: UpdateProfileInput = {
      firstName,
      lastName,
      mobile: mobile || null,
      email: email || null,
    };

    setMessage("");

    try {
      const updatedProfile = await updateProfileMutation.mutateAsync(payload);

      synchronizeForm(updatedProfile);

      setMessageType("success");
      setMessage("اطلاعات پروفایل با موفقیت ذخیره شد.");
    } catch (error) {
      setMessageType("error");

      setMessage(
        error instanceof Error ? error.message : "خطا در ذخیره اطلاعات پروفایل",
      );
    }
  }

  const fields: {
    name: keyof ProfileFormValues;
    label: string;
    required: boolean;
    autoComplete: string;
    type: string;
    direction: "rtl" | "ltr";
    maxLength: number;
  }[] = [
    {
      name: "firstName",
      label: "نام",
      required: true,
      autoComplete: "given-name",
      type: "text",
      direction: "rtl",
      maxLength: 100,
    },
    {
      name: "lastName",
      label: "نام خانوادگی",
      required: true,
      autoComplete: "family-name",
      type: "text",
      direction: "rtl",
      maxLength: 100,
    },
    {
      name: "mobile",
      label: "شماره موبایل",
      required: false,
      autoComplete: "tel",
      type: "tel",
      direction: "ltr",
      maxLength: 30,
    },
    {
      name: "email",
      label: "ایمیل",
      required: false,
      autoComplete: "email",
      type: "email",
      direction: "ltr",
      maxLength: 255,
    },
  ];

  const isSubmitting = updateProfileMutation.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className="space-y-2">
            <label
              htmlFor={field.name}
              className="block text-sm font-medium text-gray-700"
            >
              {field.label}
            </label>

            <input
              id={field.name}
              name={field.name}
              type={field.type}
              value={values[field.name]}
              onChange={(event) =>
                handleFieldChange(field.name, event.target.value)
              }
              required={field.required}
              maxLength={field.maxLength}
              autoComplete={field.autoComplete}
              dir={field.direction}
              disabled={isSubmitting}
              className="w-full rounded-xl border border-[#eae9e3] bg-[#fffefb] px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#123f35] focus:ring-2 focus:ring-[#123f35]/10 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        ))}
      </div>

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
              ذخیره تغییرات
            </>
          )}
        </button>
      </div>
    </form>
  );
}
