import FormField from "./FormField";
import type { BannerPlacement, BannerStatus } from "../../types/banner.types";

type BannerSettingsSectionProps = {
  placement: BannerPlacement;
  sortOrder: string;
  status: BannerStatus;
  onPlacementChange: (value: BannerPlacement) => void;
  onSortOrderChange: (value: string) => void;
  onStatusChange: (value: BannerStatus) => void;
};

/**
 * Renders banner placement, ordering, and publication settings.
 *
 * @param props - Current settings and their update handlers.
 * @returns The banner display settings section.
 */
export default function BannerSettingsSection({
  placement,
  sortOrder,
  status,
  onPlacementChange,
  onSortOrderChange,
  onStatusChange,
}: BannerSettingsSectionProps) {
  return (
    <section className="rounded-2xl border border-[#eae9e3] bg-white p-5">
      <h2 className="font-semibold text-gray-800">تنظیمات نمایش</h2>

      <div className="mt-5 space-y-4">
        <FormField label="جایگاه بنر">
          <select
            value={placement}
            onChange={(event) =>
              onPlacementChange(event.target.value as BannerPlacement)
            }
            className="w-full rounded-xl border border-[#eae9e3] bg-white px-3.5 py-3 text-sm outline-none transition placeholder:text-[#b0b0a8] focus:border-[#78936e]"
          >
            <option value="hero">بنر اصلی</option>
            <option value="middle">بخش میانی</option>
            <option value="bottom">بخش پایینی</option>
            <option value="sidebar">سایدبار</option>
          </select>
        </FormField>

        <FormField label="ترتیب نمایش">
          <input
            type="number"
            min="1"
            step="1"
            value={sortOrder}
            onChange={(event) => onSortOrderChange(event.target.value)}
            className="w-full rounded-xl border border-[#eae9e3] bg-white px-3.5 py-3 text-sm outline-none transition placeholder:text-[#b0b0a8] focus:border-[#78936e]"
            dir="ltr"
          />
        </FormField>

        <FormField label="وضعیت">
          <select
            value={status}
            onChange={(event) =>
              onStatusChange(event.target.value as BannerStatus)
            }
            className="w-full rounded-xl border border-[#eae9e3] bg-white px-3.5 py-3 text-sm outline-none transition placeholder:text-[#b0b0a8] focus:border-[#78936e]"
          >
            <option value="active">فعال</option>
            <option value="inactive">غیرفعال</option>
            <option value="scheduled">زمان‌بندی‌شده</option>
          </select>
        </FormField>
      </div>
    </section>
  );
}
