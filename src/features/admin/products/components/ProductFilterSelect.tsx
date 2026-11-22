import { ChevronDown } from "lucide-react";

export type ProductFilterOption = {
  label: string;
  value: string;
};

type ProductFilterSelectProps = {
  value: string;
  onChange: (value: string) => void;
  options: ProductFilterOption[];
};

/**
 * Renders a reusable select control for product filters.
 *
 * @param props - Selected value, options, and change callback.
 * @returns Styled select control.
 */
export default function ProductFilterSelect({
  value,
  onChange,
  options,
}: ProductFilterSelectProps) {
  return (
    <div className="relative min-w-0">
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-11 w-full appearance-none rounded-xl border border-[#eae9e3] bg-white px-3 pl-9 text-sm text-gray-600 outline-none transition focus:border-[#78936e]"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <ChevronDown
        size={16}
        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
      />
    </div>
  );
}
