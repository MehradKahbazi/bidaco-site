import type {
  AdminProduct,
  Brand,
  Category,
  FormValues,
} from "../types/product-form.types";

type ProductSidebarProps = {
  values: FormValues;
  categories: Category[];
  brands: Brand[];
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
 * Renders publication, category, brand and save controls.
 *
 * Inactive existing relations remain visible during editing so
 * administrators can explicitly remove or replace them.
 *
 * @param props - Product metadata and form state.
 * @returns Product sidebar.
 */
export default function ProductSidebar({
  values,
  categories,
  brands,
  updateField,
  saving,
  uploading,
}: ProductSidebarProps) {
  const visibleCategories = categories.filter(
    (category) =>
      category.active ||
      values.primaryCategoryId === String(category.id) ||
      values.categoryIds.includes(String(category.id)),
  );

  const visibleBrands = brands.filter(
    (brand) => brand.active || values.brandId === String(brand.id),
  );

  const inactiveCategories = visibleCategories.filter(
    (category) =>
      !category.active &&
      (values.primaryCategoryId === String(category.id) ||
        values.categoryIds.includes(String(category.id))),
  );

  const inactiveBrand = visibleBrands.find(
    (brand) => !brand.active && values.brandId === String(brand.id),
  );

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

              {visibleCategories.map((category) => (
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
          </div>

          <div>
            <label className={labelClass}>دسته‌بندی‌های مرتبط</label>

            <div className="max-h-56 space-y-2 overflow-y-auto rounded-xl border border-[#eae9e3] p-3">
              {visibleCategories.length === 0 ? (
                <p className="text-xs text-gray-400">
                  دسته‌بندی فعالی وجود ندارد.
                </p>
              ) : (
                visibleCategories.map((category) => {
                  const selected = values.categoryIds.includes(
                    String(category.id),
                  );

                  return (
                    <label
                      key={category.id}
                      className="flex items-center gap-2 text-sm text-gray-600"
                    >
                      <input
                        type="checkbox"
                        checked={selected}
                        disabled={!category.active && !selected}
                        onChange={(event) => {
                          const selectedIds = new Set(values.categoryIds);

                          if (event.target.checked) {
                            selectedIds.add(String(category.id));
                          } else {
                            selectedIds.delete(String(category.id));
                          }

                          updateField("categoryIds", [...selectedIds]);
                        }}
                        className="accent-[#123f35]"
                      />

                      <span>
                        {category.name}
                        {!category.active ? (
                          <span className="mr-1 text-xs text-amber-600">
                            (غیرفعال)
                          </span>
                        ) : null}
                      </span>
                    </label>
                  );
                })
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

              {visibleBrands.map((brand) => (
                <option
                  key={brand.id}
                  value={String(brand.id)}
                  disabled={!brand.active}
                >
                  {brand.name}
                  {!brand.active ? " (غیرفعال)" : ""}
                </option>
              ))}
            </select>
          </div>

          {inactiveCategories.length > 0 || inactiveBrand ? (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-7 text-amber-800">
              <p className="font-semibold">
                برخی ارتباطات این محصول غیرفعال هستند.
              </p>
              {inactiveCategories.length > 0 && (
                <p>
                  دسته‌بندی‌های غیرفعال:{" "}
                  {inactiveCategories
                    .map((category) => category.name)
                    .join("، ")}
                </p>
              )}
              {inactiveBrand && <p>برند غیرفعال: {inactiveBrand.name}</p>}
              برای ذخیره محصول باید ارتباط‌های غیرفعال را حذف یا با موارد فعال
              جایگزین کنید.
            </div>
          ) : null}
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
