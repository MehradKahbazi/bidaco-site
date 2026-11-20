import type {
  AdminProduct,
  Brand,
  Category,
  FormValues,
} from "../types/product-form.types";

type ProductSidebarProps = {
  values: FormValues;
  activeCategories: Category[];
  activeBrands: Brand[];
  updateField: <K extends keyof FormValues>(
    field: K,
    value: FormValues[K],
  ) => void;
  saving: boolean;
  uploading: boolean;
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9] disabled:cursor-not-allowed disabled:bg-gray-50";

const labelClass = "mb-2 block text-sm font-medium text-gray-700";

/**
 * Renders publication, category, brand and secondary save controls.
 *
 * @param props - Product metadata and form state.
 * @returns Product sidebar.
 */
export default function ProductSidebar({
  values,
  activeCategories,
  activeBrands,
  updateField,
  saving,
  uploading,
}: ProductSidebarProps) {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <h2 className="mb-5 font-bold text-gray-800">انتشار محصول</h2>

        <div className="space-y-4">
          <div>
            <label htmlFor="status" className={labelClass}>
              وضعیت
            </label>

            <select
              id="status"
              value={values.status}
              onChange={(event) =>
                updateField(
                  "status",
                  event.target.value as AdminProduct["status"],
                )
              }
              className={inputClass}
            >
              <option value="DRAFT">پیش‌نویس</option>
              <option value="ACTIVE">فعال</option>
              <option value="INACTIVE">غیرفعال</option>
            </select>
          </div>

          <label className="flex items-center gap-2 text-sm text-gray-600">
            <input
              type="checkbox"
              checked={values.featured}
              onChange={(event) =>
                updateField("featured", event.target.checked)
              }
              className="accent-[#123f35]"
            />
            محصول ویژه
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
        <h2 className="mb-5 font-bold text-gray-800">دسته‌بندی و برند</h2>

        <div className="space-y-4">
          <div>
            <label htmlFor="primaryCategory" className={labelClass}>
              دسته‌بندی اصلی
            </label>

            <select
              id="primaryCategory"
              value={values.primaryCategoryId}
              onChange={(event) =>
                updateField("primaryCategoryId", event.target.value)
              }
              className={inputClass}
            >
              <option value="">بدون دسته‌بندی اصلی</option>

              {activeCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>دسته‌بندی‌های مرتبط</label>

            <div className="max-h-56 space-y-2 overflow-y-auto rounded-xl border border-[#eae9e3] p-3">
              {activeCategories.length === 0 ? (
                <p className="text-xs text-gray-400">
                  دسته‌بندی فعالی وجود ندارد.
                </p>
              ) : (
                activeCategories.map((category) => (
                  <label
                    key={category.id}
                    className="flex items-center gap-2 text-sm text-gray-600"
                  >
                    <input
                      type="checkbox"
                      checked={values.categoryIds.includes(String(category.id))}
                      onChange={(event) => {
                        const selected = new Set(values.categoryIds);

                        if (event.target.checked) {
                          selected.add(String(category.id));
                        } else {
                          selected.delete(String(category.id));
                        }

                        updateField("categoryIds", [...selected]);
                      }}
                      className="accent-[#123f35]"
                    />

                    {category.name}
                  </label>
                ))
              )}
            </div>
          </div>

          <div>
            <label htmlFor="brand" className={labelClass}>
              برند
            </label>

            <select
              id="brand"
              value={values.brandId}
              onChange={(event) => updateField("brandId", event.target.value)}
              className={inputClass}
            >
              <option value="">بدون برند</option>

              {activeBrands.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <button
        type="submit"
        disabled={saving || uploading}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#123f35] px-5 py-3.5 text-sm font-medium text-white transition hover:bg-[#1b5547] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving ? "در حال ذخیره..." : "ذخیره محصول"}
      </button>
    </div>
  );
}
