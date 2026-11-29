import Link from "next/link";
import { ArrowRight, LoaderCircle, Save } from "lucide-react";

type CategoryFormHeaderProps = {
  isEditing: boolean;
  saving: boolean;
};

/**
 * Renders the category form heading, back navigation and save action.
 *
 * @param props - Form mode and submission state.
 * @returns Category form header.
 */
export default function CategoryFormHeader({
  isEditing,
  saving,
}: CategoryFormHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <Link
          href="/admin/categories"
          className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#123f35]"
        >
          <ArrowRight size={16} />
          بازگشت به دسته‌بندی‌ها
        </Link>

        <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
          {isEditing ? "ویرایش دسته‌بندی" : "افزودن دسته‌بندی"}
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          اطلاعات دسته‌بندی را وارد یا ویرایش کن.
        </p>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1b5547] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving ? (
          <LoaderCircle size={17} className="animate-spin" />
        ) : (
          <Save size={17} />
        )}

        {saving ? "در حال ذخیره..." : "ذخیره دسته‌بندی"}
      </button>
    </div>
  );
}
