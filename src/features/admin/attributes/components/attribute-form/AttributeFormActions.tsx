import Link from "next/link";
import { LoaderCircle, Save } from "lucide-react";

/**
 * Props accepted by the attribute form actions.
 */
type AttributeFormActionsProps = {
  /** Determines whether the form is editing an existing attribute. */
  isEditing: boolean;

  /** Determines whether a submission is in progress. */
  isSubmitting: boolean;

  /** Determines whether the current user can submit the form. */
  canSubmit: boolean;
};

/**
 * Renders the submit and cancel actions.
 *
 * @param props - Form mode, permission, and submission state.
 * @returns The attribute form action buttons.
 */
export default function AttributeFormActions({
  isEditing,
  isSubmitting,
  canSubmit,
}: AttributeFormActionsProps) {
  return (
    <div className="flex flex-col gap-3">
      <button
        type="submit"
        disabled={isSubmitting || !canSubmit}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#1b5548] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <LoaderCircle size={17} className="animate-spin" />
        ) : (
          <Save size={17} />
        )}

        {isSubmitting
          ? "در حال ثبت..."
          : isEditing
            ? "ثبت تغییرات"
            : "ثبت ویژگی"}
      </button>

      <Link
        href="/admin/attributes"
        className="rounded-xl border border-[#eae9e3] bg-white px-5 py-3.5 text-center text-sm font-medium text-gray-600 transition hover:bg-[#f7f8f5]"
      >
        انصراف
      </Link>
    </div>
  );
}
