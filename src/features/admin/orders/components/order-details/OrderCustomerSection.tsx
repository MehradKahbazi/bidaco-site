import { Copy, Mail, Phone, UserRound } from "lucide-react";

import type { AdminOrderApiCustomer } from "../../types/admin-order-api.types";
import SectionCard from "./SectionCard";

/**
 * Defines the properties of the customer information section.
 */
type OrderCustomerSectionProps = {
  customer: AdminOrderApiCustomer;
  onCopyText: (value: string) => Promise<void>;
};

/**
 * Displays customer contact information and provides a copy action.
 *
 * @param props - Customer information and copy callback.
 * @returns Customer information section.
 */
export default function OrderCustomerSection({
  customer,
  onCopyText,
}: OrderCustomerSectionProps) {
  const fullName = [customer.firstName, customer.lastName]
    .filter(Boolean)
    .join(" ");

  return (
    <SectionCard title="اطلاعات مشتری" icon={UserRound}>
      <div className="space-y-3">
        <p className="font-semibold text-gray-700">
          {fullName || "نام مشتری ثبت نشده است"}
        </p>

        <div className="flex items-center gap-2 text-sm text-gray-500">
          <Phone size={15} />

          <span dir="ltr">{customer.mobile || "—"}</span>

          {customer.mobile && (
            <button
              type="button"
              onClick={() => onCopyText(customer.mobile!)}
              className="mr-auto text-gray-400 hover:text-[#123f35]"
              aria-label="کپی شماره تماس"
            >
              <Copy size={14} />
            </button>
          )}
        </div>

        <div className="flex min-w-0 items-center gap-2 text-sm text-gray-500">
          <Mail size={15} className="shrink-0" />

          <span className="truncate" dir="ltr">
            {customer.email || "ایمیل ثبت نشده است"}
          </span>
        </div>
      </div>
    </SectionCard>
  );
}
