/**
 * Defines the properties of a label-value information row.
 */
type InfoRowProps = {
  label: string;
  value: string;
  dir?: "ltr" | "rtl";
};

/**
 * Renders a responsive label-value row inside an order details section.
 *
 * @param props - Label, value, and optional text direction.
 * @returns Formatted information row.
 */
export default function InfoRow({ label, value, dir }: InfoRowProps) {
  return (
    <div className="flex flex-col gap-1.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <span className="text-xs text-gray-500">{label}</span>

      <span
        dir={dir}
        className="text-sm font-medium text-gray-700 sm:text-left"
      >
        {value}
      </span>
    </div>
  );
}
