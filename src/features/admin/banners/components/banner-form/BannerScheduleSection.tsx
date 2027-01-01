import FormField from "./FormField";

/**
 * Defines the optional date range used to schedule banner visibility.
 */
type BannerScheduleSectionProps = {
  startDate: string;
  endDate: string;
  onStartDateChange: (value: string) => void;
  onEndDateChange: (value: string) => void;
};

/**
 * Collects the optional date range used to schedule banner visibility.
 *
 * @param props - Current dates and their update handlers.
 * @returns The banner schedule section.
 */
export default function BannerScheduleSection({
  startDate,
  endDate,
  onStartDateChange,
  onEndDateChange,
}: BannerScheduleSectionProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
      <h2 className="font-semibold text-gray-800">زمان نمایش</h2>

      <div className="mt-5 space-y-4">
        <FormField label="تاریخ شروع">
          <input
            type="date"
            value={startDate}
            onChange={(event) => onStartDateChange(event.target.value)}
            className="w-full rounded-xl border border-[#eae9e3] bg-white px-3.5 py-3 text-sm outline-none transition placeholder:text-[#b0b0a8] focus:border-[#78936e]"
            dir="ltr"
          />
        </FormField>

        <FormField label="تاریخ پایان">
          <input
            type="date"
            value={endDate}
            onChange={(event) => onEndDateChange(event.target.value)}
            className="w-full rounded-xl border border-[#eae9e3] bg-white px-3.5 py-3 text-sm outline-none transition placeholder:text-[#b0b0a8] focus:border-[#78936e]"
            dir="ltr"
          />
        </FormField>

        <p className="text-xs leading-6 text-gray-400">
          تعیین تاریخ شروع و پایان اختیاری است. بنر فقط در بازه زمانی تعیین‌شده
          نمایش داده می‌شود.
        </p>
      </div>
    </section>
  );
}
