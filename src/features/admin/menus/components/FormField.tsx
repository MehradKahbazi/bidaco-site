import type { ReactNode } from "react";

/**
 * Defines a labeled form field container.
 */
type FormFieldProps = {
  label: string;
  children: ReactNode;
};

/**
 * Provides consistent spacing and labeling for menu form controls.
 */
export default function FormField({ label, children }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      {children}
    </div>
  );
}
