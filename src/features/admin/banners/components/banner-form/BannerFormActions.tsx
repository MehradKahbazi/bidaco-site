import Link from "next/link";
import { LoaderCircle, Save } from "lucide-react";

type BannerFormActionsProps = {
  mode: "create" | "edit";
  isSubmitting?: boolean;
};

/**
 * Renders the form submission and cancellation actions.
 *
 * @param props - Form mode and submission state.
 * @returns The banner form action controls.
 */
export default function BannerFormActions({
  mode,
  isSubmitting = false,
}: BannerFormActionsProps) {
  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
      <Link
        href="/admin/banners"
        className="rounded-xl border border-[#eae9e3] px-5 py-3 text-center text-sm text-gray-600 hover:bg-gray-50"
      >
        انصراف
      </Link>

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3 text-sm font-medium text-white hover:bg-[#1b5547] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <LoaderCircle size={17} className="animate-spin" />
        ) : (
          <Save size={17} />
        )}

        {isSubmitting
          ? "در حال ذخیره..."
          : mode === "create"
            ? "ایجاد بنر"
            : "ذخیره تغییرات"}
      </button>
    </div>
  );
}
