import type { MockAttributeType } from "../../types/attribute.mock.types";
import {
  ATTRIBUTE_INPUT_CLASS,
  ATTRIBUTE_LABEL_CLASS,
} from "./attribute-form.styles";

/**
 * Props accepted by the attribute basic information section.
 */
type AttributeBasicInfoSectionProps = {
  /** Current attribute name. */
  name: string;
  /** Current attribute slug. */
  slug: string;
  /** Currently selected input type. */
  type: MockAttributeType;
  /** Handles changes to the attribute name. */
  onNameChange: (value: string) => void;
  /** Handles changes to the attribute slug. */
  onSlugChange: (value: string) => void;
  /** Handles changes to the attribute input type. */
  onTypeChange: (value: MockAttributeType) => void;
};

const TYPE_DESCRIPTIONS: Record<MockAttributeType, string> = {
  text: "مقدار ویژگی به‌صورت متن آزاد وارد می‌شود.",
  number: "مقدار ویژگی به‌صورت عدد وارد می‌شود.",
  select: "کاربر فقط یک مقدار از گزینه‌ها انتخاب می‌کند.",
  multiselect: "کاربر می‌تواند چند مقدار از گزینه‌ها انتخاب کند.",
};

/**
 * Renders the name, slug, and input type fields.
 *
 * @param props - Current values and field change handlers.
 * @returns The basic information section.
 */
export default function AttributeBasicInfoSection({
  name,
  slug,
  type,
  onNameChange,
  onSlugChange,
  onTypeChange,
}: AttributeBasicInfoSectionProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <h2 className="mb-5 font-bold text-gray-800">اطلاعات ویژگی</h2>

      <div className="space-y-5">
        <div>
          <label htmlFor="name" className={ATTRIBUTE_LABEL_CLASS}>
            نام ویژگی <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            required
            value={name}
            onChange={(event) => onNameChange(event.target.value)}
            placeholder="مثلاً گرماژ"
            className={ATTRIBUTE_INPUT_CLASS}
          />
        </div>

        <div>
          <label htmlFor="slug" className={ATTRIBUTE_LABEL_CLASS}>
            کلید ویژگی (Slug)
          </label>
          <input
            id="slug"
            dir="ltr"
            value={slug}
            onChange={(event) => onSlugChange(event.target.value)}
            placeholder="grammage"
            className={`${ATTRIBUTE_INPUT_CLASS} text-left`}
          />
          <p className="mt-2 text-xs text-gray-400">
            برای استفاده در API و ساختار داده محصول کاربرد دارد.
          </p>
        </div>

        <div>
          <label htmlFor="type" className={ATTRIBUTE_LABEL_CLASS}>
            نوع ورودی <span className="text-red-500">*</span>
          </label>
          <select
            id="type"
            value={type}
            onChange={(event) =>
              onTypeChange(event.target.value as MockAttributeType)
            }
            className={ATTRIBUTE_INPUT_CLASS}
          >
            <option value="text">متنی</option>
            <option value="number">عددی</option>
            <option value="select">انتخابی</option>
            <option value="multiselect">چندانتخابی</option>
          </select>

          <p className="mt-2 text-xs leading-6 text-gray-400">
            {TYPE_DESCRIPTIONS[type]}
          </p>
        </div>
      </div>
    </section>
  );
}
