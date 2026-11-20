import type { FormValues } from "../types/product-form.types";

type ProductGeneralInfoProps = {
  values: FormValues;
  updateField: <K extends keyof FormValues>(
    field: K,
    value: FormValues[K],
  ) => void;
};

const inputClass =
  "w-full rounded-xl border border-[#eae9e3] bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-[#78936e] focus:ring-2 focus:ring-[#edf4e9] disabled:cursor-not-allowed disabled:bg-gray-50";

const labelClass = "mb-2 block text-sm font-medium text-gray-700";

/**
 * Renders editable general product information.
 *
 * @param props - Product values and field update handler.
 * @returns General product information section.
 */
export default function ProductGeneralInfo({
  values,
  updateField,
}: ProductGeneralInfoProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <h2 className="mb-5 font-bold text-gray-800">اطلاعات عمومی</h2>

      <div className="space-y-5">
        <div>
          <label htmlFor="name" className={labelClass}>
            نام محصول <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            required
            maxLength={250}
            value={values.name}
            onChange={(event) => updateField("name", event.target.value)}
            placeholder="مثلاً کاغذ تحریر A4"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="slug" className={labelClass}>
            آدرس محصول (Slug)
          </label>
          <input
            id="slug"
            dir="ltr"
            maxLength={270}
            value={values.slug}
            onChange={(event) => updateField("slug", event.target.value)}
            placeholder="a4-paper"
            className={`${inputClass} text-left`}
          />
          <p className="mt-2 text-xs text-gray-400">
            در صورت خالی بودن، آدرس توسط سرور تولید می‌شود.
          </p>
        </div>

        <div>
          <label htmlFor="shortDescription" className={labelClass}>
            توضیح کوتاه
          </label>
          <textarea
            id="shortDescription"
            rows={2}
            value={values.shortDescription}
            onChange={(event) =>
              updateField("shortDescription", event.target.value)
            }
            className={`${inputClass} resize-y`}
          />
        </div>

        <div>
          <label htmlFor="description" className={labelClass}>
            توضیحات کامل
          </label>
          <textarea
            id="description"
            rows={6}
            value={values.description}
            onChange={(event) => updateField("description", event.target.value)}
            placeholder="توضیحات و مشخصات محصول..."
            className={`${inputClass} resize-y`}
          />
        </div>
      </div>
    </section>
  );
}
