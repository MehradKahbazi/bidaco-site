import FormField from "./FormField";

type BannerBasicInfoSectionProps = {
  title: string;
  description: string;
  link: string;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
  onLinkChange: (value: string) => void;
};

/**
 * Collects the banner's title, description, and optional destination URL.
 *
 * @param props - Current field values and their update handlers.
 * @returns The banner basic information section.
 */
export default function BannerBasicInfoSection({
  title,
  description,
  link,
  onTitleChange,
  onDescriptionChange,
  onLinkChange,
}: BannerBasicInfoSectionProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5 sm:p-6">
      <h2 className="font-semibold text-gray-800">اطلاعات بنر</h2>

      <div className="mt-5 space-y-5">
        <FormField label="عنوان بنر" required>
          <input
            value={title}
            onChange={(event) => onTitleChange(event.target.value)}
            placeholder="عنوان بنر را وارد کنید"
            className="w-full rounded-xl border border-[#eae9e3] bg-white px-3.5 py-3 text-sm outline-none transition placeholder:text-[#b0b0a8] focus:border-[#78936e]"
          />
        </FormField>

        <FormField label="توضیحات">
          <textarea
            value={description}
            onChange={(event) => onDescriptionChange(event.target.value)}
            rows={3}
            placeholder="توضیح کوتاهی درباره بنر..."
            className="form-input resize-y"
          />
        </FormField>

        <FormField label="لینک مقصد">
          <input
            value={link}
            onChange={(event) => onLinkChange(event.target.value)}
            placeholder="/products یا https://example.com"
            dir="ltr"
            className="form-input text-left"
          />
          <p className="mt-2 text-xs text-gray-400">
            کاربر پس از کلیک روی بنر به این آدرس منتقل می‌شود.
          </p>
        </FormField>
      </div>
    </section>
  );
}
