"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, Info, LoaderCircle, Save } from "lucide-react";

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
};

/**
 * Provides the authenticated customer's profile editing form.
 *
 * Contact information is displayed as read-only until ownership
 * verification is implemented.
 *
 * @param props - Initial profile information.
 * @returns Customer profile editing form.
 */
export default function ProfileForm({ initialData }: ProfileFormProps) {
  const updateProfileMutation = useUpdateProfile();

  const [values, setValues] = useState<ProfileFormValues>({
    firstName: initialData.firstName,
    lastName: initialData.lastName,
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success",
  );

  /**
   * Updates a single editable profile field.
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
   * Synchronizes editable form values with the backend response.
   *
   * @param profile - Updated profile returned by the backend.
   */
  function synchronizeForm(profile: UpdatedProfile): void {
    setValues({
      firstName: profile.firstName ?? "",
      lastName: profile.lastName ?? "",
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

    if (!firstName || !lastName) {
      setMessageType("error");
      setMessage("نام و نام خانوادگی را وارد کنید.");
      return;
    }

    const payload: UpdateProfileInput = {
      firstName,
      lastName,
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

  const editableFields: {
    name: keyof ProfileFormValues;
    label: string;
    autoComplete: string;
  }[] = [
    {
      name: "firstName",
      label: "نام",
      autoComplete: "given-name",
    },
    {
      name: "lastName",
      label: "نام خانوادگی",
      autoComplete: "family-name",
    },
  ];

  const isSubmitting = updateProfileMutation.isPending;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        {editableFields.map((field) => (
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
              type="text"
              value={values[field.name]}
              onChange={(event) =>
                handleFieldChange(field.name, event.target.value)
              }
              required
              maxLength={100}
              autoComplete={field.autoComplete}
              dir="rtl"
              disabled={isSubmitting}
              className="w-full rounded-xl border border-[#eae9e3] bg-[#fffefb] px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-[#123f35] focus:ring-2 focus:ring-[#123f35]/10 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        ))}

        <div className="space-y-2">
          <label
            htmlFor="mobile"
            className="block text-sm font-medium text-gray-700"
          >
            شماره موبایل
          </label>

          <input
            id="mobile"
            name="mobile"
            type="tel"
            value={initialData.mobile}
            readOnly
            dir="ltr"
            autoComplete="tel"
            className="w-full cursor-not-allowed rounded-xl border border-[#eae9e3] bg-gray-50 px-4 py-3 text-left text-sm text-gray-500 outline-none"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700"
          >
            ایمیل
          </label>

          <input
            id="email"
            name="email"
            type="email"
            value={initialData.email}
            readOnly
            dir="ltr"
            autoComplete="email"
            className="w-full cursor-not-allowed rounded-xl border border-[#eae9e3] bg-gray-50 px-4 py-3 text-left text-sm text-gray-500 outline-none"
          />
        </div>
      </div>

      <div className="flex items-start gap-2 rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
        <Info size={18} className="mt-0.5 shrink-0" />
        <p>
          برای تغییر شماره موبایل یا ایمیل، ابتدا باید مالکیت اطلاعات جدید تأیید
          شود. امکان تغییر این اطلاعات در حال حاضر غیرفعال است.
        </p>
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
