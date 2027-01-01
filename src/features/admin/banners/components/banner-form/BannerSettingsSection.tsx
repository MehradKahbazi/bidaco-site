import FormField from "./FormField";
import type { BannerPlacement } from "../../types/banner.types";

type BannerSettingsSectionProps = {
  placement: BannerPlacement;
  sortOrder: string;
  isActive: boolean;
  onPlacementChange: (value: BannerPlacement) => void;
  onSortOrderChange: (value: string) => void;
  onIsActiveChange: (value: boolean) => void;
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
  isActive,
  onPlacementChange,
  onSortOrderChange,
  onIsActiveChange,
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
            className="w-full rounded-xl border border-[#eae9e3] bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#78936e]"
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
            min="0"
            step="1"
            value={sortOrder}
            onChange={(event) => onSortOrderChange(event.target.value)}
            className="w-full rounded-xl border border-[#eae9e3] bg-white px-3.5 py-3 text-sm outline-none transition focus:border-[#78936e]"
            dir="ltr"
          />
        </FormField>

        <div className="flex items-center justify-between gap-4 rounded-xl border border-[#eae9e3] p-3">
          <div>
            <p className="text-sm font-medium text-gray-700">فعال‌سازی بنر</p>
            <p className="mt-1 text-xs text-gray-400">
              بنر غیرفعال در سایت نمایش داده نمی‌شود.
            </p>
          </div>

          <button
            type="button"
            role="switch"
            aria-checked={isActive}
            onClick={() => onIsActiveChange(!isActive)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition ${
              isActive ? "bg-[#123f35]" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                isActive ? "right-1" : "right-6"
              }`}
            />
          </button>
        </div>
      </div>
    </section>
  );
}
