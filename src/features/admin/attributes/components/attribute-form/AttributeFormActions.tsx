import Link from "next/link";
import { Save } from "lucide-react";

/**
 * Props accepted by the attribute form actions.
 */
type AttributeFormActionsProps = {
  /** Determines whether the form is editing an existing attribute. */
  isEditing: boolean;
};

/**
 * Renders the submit and cancel actions.
 *
 * @param props - Form mode used to determine the submit label.
 * @returns The attribute form action buttons.
 */
export default function AttributeFormActions({
  isEditing,
}: AttributeFormActionsProps) {
  return (
    <div className="flex flex-col gap-3">
      <button
        type="submit"
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#1b5548]"
      >
        <Save size={17} />
        {isEditing ? "ثبت تغییرات" : "ثبت ویژگی"}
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
