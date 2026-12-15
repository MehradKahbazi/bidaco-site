import type { AdminCategoryApi } from "../../types/category.types";

import type {
  CategoryFormValues,
  UpdateCategoryFormField,
} from "../types/category-form.types";

type CategoryGeneralInfoProps = {
  values: CategoryFormValues;
  activeParents: AdminCategoryApi[];
  loadingParents: boolean;
  updateField: UpdateCategoryFormField;
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9] disabled:cursor-not-allowed disabled:bg-gray-50";

const labelClass = "mb-2 block text-sm font-medium text-gray-700";

/**
 * Renders editable general category information.
 *
 * @param props - Category values and parent selection options.
 * @returns General category information section.
 */
export default function CategoryGeneralInfo({
  values,
  activeParents,
  loadingParents,
  updateField,
}: CategoryGeneralInfoProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <h2 className="mb-5 font-bold text-gray-800">اطلاعات عمومی</h2>

      <div className="space-y-5">
        <div>
          <label htmlFor="title" className={labelClass}>
            نام دسته‌بندی <span className="text-red-500">*</span>
          </label>

          <input
            id="title"
            required
            maxLength={200}
            value={values.title}
            onChange={(event) => updateField("title", event.target.value)}
            placeholder="مثلاً کاغذ تحریر"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="slug" className={labelClass}>
            آدرس دسته‌بندی (Slug)
          </label>

          <input
            id="slug"
            dir="ltr"
            maxLength={220}
            value={values.slug}
            onChange={(event) => updateField("slug", event.target.value)}
            placeholder="writing-paper"
            className={`${inputClass} text-left`}
          />

          <p className="mt-2 text-xs text-gray-400">
            در صورت خالی بودن، آدرس توسط سرور تولید می‌شود.
          </p>
        </div>

        <div>
          <label htmlFor="description" className={labelClass}>
            توضیحات
          </label>

          <textarea
            id="description"
            rows={5}
            value={values.description}
            onChange={(event) => updateField("description", event.target.value)}
            placeholder="توضیح کوتاهی درباره این دسته‌بندی..."
            className={`${inputClass} resize-y`}
          />
        </div>

        <div>
          <label htmlFor="parentId" className={labelClass}>
            دسته‌بندی والد
          </label>

          <select
            id="parentId"
            value={values.parentId}
            onChange={(event) => updateField("parentId", event.target.value)}
            disabled={loadingParents}
            className={inputClass}
          >
            <option value="">بدون والد (دسته‌بندی اصلی)</option>

            {activeParents.map((category) => (
              <option
                key={category.id}
                value={String(category.id)}
                disabled={!category.active}
              >
                {category.name}
                {!category.active ? " (غیرفعال)" : ""}
              </option>
            ))}
          </select>

          <p className="mt-2 text-xs text-gray-400">
            {loadingParents
              ? "در حال دریافت دسته‌بندی‌ها..."
              : "برای ساخت زیردسته، دسته‌بندی والد را انتخاب کن. والد غیرفعال قابل انتخاب نیست."}
          </p>
        </div>
      </div>
    </section>
  );
}
