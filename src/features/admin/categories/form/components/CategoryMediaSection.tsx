import { ImagePlus } from "lucide-react";

import type {
  CategoryFormValues,
  UpdateCategoryFormField,
} from "../types/category-form.types";

type CategoryMediaSectionProps = {
  values: CategoryFormValues;
  updateField: UpdateCategoryFormField;
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9]";

/**
 * Renders the category image URL field and its preview.
 *
 * @param props - Category image value and update handler.
 * @returns Category media section.
 */
export default function CategoryMediaSection({
  values,
  updateField,
}: CategoryMediaSectionProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <h2 className="mb-5 font-bold text-gray-800">تصویر دسته‌بندی</h2>

      <label
        htmlFor="image"
        className="mb-2 block text-sm font-medium text-gray-700"
      >
        آدرس تصویر
      </label>

      <input
        id="image"
        dir="ltr"
        maxLength={500}
        value={values.image}
        onChange={(event) => updateField("image", event.target.value)}
        placeholder="/images/category-paper.jpg"
        className={`${inputClass} text-left`}
      />

      {values.image ? (
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-[#eae9e3] p-3">
          <div className="flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-[#f6f6f1]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={values.image}
              alt={values.title || "تصویر دسته‌بندی"}
              className="size-full object-cover"
            />
          </div>

          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-700">پیش‌نمایش تصویر</p>

            <p dir="ltr" className="mt-1 truncate text-xs text-gray-400">
              {values.image}
            </p>
          </div>
        </div>
      ) : (
        <div className="mt-4 flex min-h-28 flex-col items-center justify-center rounded-xl border border-dashed border-[#d8ddd3] bg-[#fafbf8] text-gray-400">
          <ImagePlus size={26} />
          <span className="mt-2 text-xs">تصویری انتخاب نشده است</span>
        </div>
      )}
    </section>
  );
}
