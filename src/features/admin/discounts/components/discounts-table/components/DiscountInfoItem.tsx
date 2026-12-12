type DiscountInfoItemProps = {
  label: string;
  value: string;
};

/**
 * Displays a labeled coupon information value.
 *
 * @param props - Information label and value.
 * @returns Coupon information item.
 */
export default function DiscountInfoItem({
  label,
  value,
}: DiscountInfoItemProps) {
  return (
    <div>
      <p className="text-gray-400">{label}</p>
      <p className="mt-1 font-medium text-gray-700">{value}</p>
    </div>
  );
}
