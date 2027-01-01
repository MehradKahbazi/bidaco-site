import Link from "next/link";
import { Save } from "lucide-react";

type BannerFormActionsProps = {
  mode: "create" | "edit";
};

/**
 * Renders the form submission and cancellation actions.
 *
 * @param props - Current form mode.
 * @returns The banner form action controls.
 */
export default function BannerFormActions({ mode }: BannerFormActionsProps) {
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
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3 text-sm font-medium text-white hover:bg-[#1b5547]"
      >
        <Save size={17} />
        {mode === "create" ? "ایجاد بنر" : "ذخیره تغییرات"}
      </button>
    </div>
  );
}
