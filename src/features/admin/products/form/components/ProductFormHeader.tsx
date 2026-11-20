import Link from "next/link";
import { ArrowRight, LoaderCircle, Save } from "lucide-react";

type ProductFormHeaderProps = {
  isEditing: boolean;
  saving: boolean;
  uploading: boolean;
};

/**
 * Renders the product form heading, back navigation and primary submit action.
 *
 * @param props - Header state and form mode.
 * @returns Product form header.
 */
export default function ProductFormHeader({
  isEditing,
  saving,
  uploading,
}: ProductFormHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <Link
          href="/admin/products"
          className="mb-3 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#123f35]"
        >
          <ArrowRight size={16} />
          بازگشت به محصولات
        </Link>

        <h1 className="text-xl font-bold text-[#123f35] sm:text-2xl">
          {isEditing ? "ویرایش محصول" : "افزودن محصول جدید"}
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          اطلاعات محصول، متغیرها و موجودی انبار را مدیریت کن.
        </p>
      </div>

      <button
        type="submit"
        disabled={saving || uploading}
        className="inline-flex items-center gap-2 rounded-xl bg-[#123f35] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#1b5547] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving ? (
          <LoaderCircle size={17} className="animate-spin" />
        ) : (
          <Save size={17} />
        )}
        {saving ? "در حال ذخیره..." : "ذخیره محصول"}
      </button>
    </div>
  );
}
