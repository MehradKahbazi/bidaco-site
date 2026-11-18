"use client";

import { useRef, useState } from "react";
import type { FormEvent } from "react";
import { CheckCircle2, LoaderCircle, Save } from "lucide-react";

import { clientApi } from "@/lib/api/client";

/**
 * Represents the editable profile fields displayed in the form.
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
 * Represents the normalized user profile returned by the profile API.
 */
type UpdatedProfile = {
  id: number;
  firstName: string | null;
  lastName: string | null;
  mobile: string | null;
  email: string | null;
  role: string;
};

/**
 * Represents the API response returned after updating a profile.
 */
type UpdateProfileResponse = {
  success: boolean;
  data: UpdatedProfile | { user: UpdatedProfile };
  meta: unknown | null;
};

/**
 * Represents the profile fields submitted by the user.
 */
type ProfilePayload = {
  firstName: string;
  lastName: string;
  mobile: string | null;
  email: string | null;
};

/**
 * Extracts the updated user from the API response.
 *
 * @param response - Response returned by the profile endpoint.
 * @returns Updated user profile.
 */
function extractUpdatedProfile(
  response: UpdateProfileResponse,
): UpdatedProfile {
  const data = response.data;

  return "user" in data ? data.user : data;
}

/**
 * Provides the customer profile editing form.
 *
 * @remarks
 * The form submits profile changes through the Next.js BFF endpoint.
 * Authentication is handled by the server using the HttpOnly cookie.
 *
 * Customers can update their first name, last name, mobile number,
 * and email address.
 *
 * @param props - Initial profile information.
 * @returns Customer profile editing form.
 */
export default function ProfileForm({ initialData }: ProfileFormProps) {
  const formRef = useRef<HTMLFormElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">(
    "success",
  );

  /**
   * Handles profile submission and sends the changes to the backend.
   *
   * @param event - Form submission event.
   * @returns Promise resolved after the update request completes.
   */
  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ): Promise<void> {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const formData = new FormData(event.currentTarget);

    const profile: ProfilePayload = {
      firstName: String(formData.get("firstName") ?? "").trim(),
      lastName: String(formData.get("lastName") ?? "").trim(),
      mobile: String(formData.get("mobile") ?? "").trim() || null,
      email:
        String(formData.get("email") ?? "")
          .trim()
          .toLowerCase() || null,
    };

    if (!profile.firstName || !profile.lastName) {
      setMessageType("error");
      setMessage("نام و نام خانوادگی را وارد کنید.");
      return;
    }

    setIsSubmitting(true);
    setMessage("");

    try {
      const response = await clientApi<UpdateProfileResponse>("/users/me", {
        method: "PATCH",
        body: JSON.stringify(profile),
      });

      if (!response.success || !response.data) {
        throw new Error("ذخیره اطلاعات پروفایل انجام نشد.");
      }

      const updatedProfile = extractUpdatedProfile(response);

      formRef.current?.reset();

      const firstNameInput = formRef.current?.elements.namedItem(
        "firstName",
      ) as HTMLInputElement | null;

      const lastNameInput = formRef.current?.elements.namedItem(
        "lastName",
      ) as HTMLInputElement | null;

      const mobileInput = formRef.current?.elements.namedItem(
        "mobile",
      ) as HTMLInputElement | null;

      const emailInput = formRef.current?.elements.namedItem(
        "email",
      ) as HTMLInputElement | null;

      if (firstNameInput) {
        firstNameInput.value = updatedProfile.firstName ?? "";
      }

      if (lastNameInput) {
        lastNameInput.value = updatedProfile.lastName ?? "";
      }

      if (mobileInput) {
        mobileInput.value = updatedProfile.mobile ?? "";
      }

      if (emailInput) {
        emailInput.value = updatedProfile.email ?? "";
      }

      setMessageType("success");
      setMessage("اطلاعات پروفایل با موفقیت ذخیره شد.");
    } catch (error) {
      setMessageType("error");

      setMessage(
        error instanceof Error ? error.message : "خطا در ذخیره اطلاعات پروفایل",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const fields = [
    {
      name: "firstName",
      label: "نام",
      value: initialData.firstName,
      required: true,
      autoComplete: "given-name",
      type: "text",
      direction: "rtl",
    },
    {
      name: "lastName",
      label: "نام خانوادگی",
      value: initialData.lastName,
      required: true,
      autoComplete: "family-name",
      type: "text",
      direction: "rtl",
    },
    {
      name: "mobile",
      label: "شماره موبایل",
      value: initialData.mobile,
      required: false,
      autoComplete: "tel",
      type: "tel",
      direction: "ltr",
    },
    {
      name: "email",
      label: "ایمیل",
      value: initialData.email,
      required: false,
      autoComplete: "email",
      type: "email",
      direction: "ltr",
    },
  ] as const;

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

            <input
              id={field.name}
              name={field.name}
              type={field.type}
              defaultValue={field.value}
              required={field.required}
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
