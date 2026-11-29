import { FolderTree } from "lucide-react";

import type {
  CategoryFormValues,
  UpdateCategoryFormField,
} from "../types/category-form.types";

type CategorySidebarProps = {
  values: CategoryFormValues;
  updateField: UpdateCategoryFormField;
  saving: boolean;
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9] disabled:cursor-not-allowed disabled:bg-gray-50";

const labelClass = "mb-2 block text-sm font-medium text-gray-700";

/**
 * Renders category publication status and a live summary.
 *
 * @param props - Category values and update handler.
 * @returns Category sidebar.
 */
export default function CategorySidebar({
  values,
  updateField,
  saving,
}: CategorySidebarProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <h2 className="mb-5 font-bold text-gray-800">وضعیت دسته‌بندی</h2>

        <div>
          <label htmlFor="status" className={labelClass}>
            وضعیت انتشار
          </label>

          <select
            id="status"
            value={values.status}
            onChange={(event) =>
              updateField(
                "status",
                event.target.value as CategoryFormValues["status"],
              )
            }
            className={inputClass}
          >
            <option value="active">فعال</option>
            <option value="inactive">غیرفعال</option>
          </select>
        </div>
      </section>

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <h2 className="mb-4 font-bold text-gray-800">خلاصه</h2>

        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-[#edf4e9] text-[#315b3d]">
            <FolderTree size={21} />
          </span>

          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-gray-800">
              {values.title || "نام دسته‌بندی"}
            </p>

            <p className="mt-1 text-xs text-gray-400">
              {values.parentId ? "زیردسته" : "دسته‌بندی اصلی"}
            </p>
          </div>
        </div>
      </section>

      <button
        type="submit"
        disabled={saving}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#1b5547] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving ? "در حال ذخیره..." : "ذخیره دسته‌بندی"}
      </button>
    </div>
  );
}
