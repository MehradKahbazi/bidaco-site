import type { ReactNode } from "react";
import type { BannerFormFieldProps } from "./banner-form.types";

/**
 * Renders a consistently styled label and its associated form control.
 *
 * @param props - Field label, required state, and control content.
 * @returns A labeled form field.
 */
export default function FormField({
  label,
  required = false,
  children,
}: BannerFormFieldProps & { children: ReactNode }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="mr-1 text-red-500">*</span>}
      </label>
      {children}
    </div>
  );
}
