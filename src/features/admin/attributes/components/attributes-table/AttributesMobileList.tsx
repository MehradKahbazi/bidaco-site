import type { MockAdminAttribute } from "../../types/attribute.mock.types";

import { ATTRIBUTE_TYPE_LABELS } from "./attributes-table.constants";
import AttributeActions from "./AttributeActions";
import AttributeEmptyState from "./AttributeEmptyState";
import { InfoItem, StatusBadge } from "./AttributeStatus";

/**
 * Props accepted by the mobile attributes list.
 */
type AttributesMobileListProps = {
  /** Attributes matching the current filters. */
  attributes: MockAdminAttribute[];
  /** Toggles an attribute status. */
  onToggle: (attribute: MockAdminAttribute) => void;
  /** Requests deletion of an attribute. */
  onDelete: (attribute: MockAdminAttribute) => void;
};

/**
 * Renders attributes as responsive cards on smaller screens.
 *
 * @param props - Filtered attributes and action handlers.
 * @returns The mobile attributes list.
 */
export default function AttributesMobileList({
  attributes,
  onToggle,
  onDelete,
}: AttributesMobileListProps) {
  return (
    <div className="space-y-3 md:hidden">
      {attributes.map((attribute) => (
        <div
          key={attribute.id}
          className="rounded-2xl border border-[#eae9e3] bg-white p-4"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="font-medium text-gray-800">{attribute.name}</p>

              <p dir="ltr" className="mt-1 text-right text-xs text-gray-400">
                {attribute.slug}
              </p>
            </div>

            <StatusBadge status={attribute.status} />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-[#f0f0eb] pt-3 text-xs">
            <InfoItem
              label="نوع ورودی"
              value={ATTRIBUTE_TYPE_LABELS[attribute.type]}
            />

            <InfoItem
              label="تعداد مقادیر"
              value={attribute.values.length.toLocaleString("fa-IR")}
            />

            <InfoItem
              label="قابل فیلتر"
              value={attribute.isFilterable ? "بله" : "خیر"}
            />

            <InfoItem
              label="ضروری"
              value={attribute.isRequired ? "بله" : "خیر"}
            />
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-[#f0f0eb] pt-3">
            <button
              type="button"
              onClick={() => onToggle(attribute)}
              className="text-xs text-gray-500 hover:text-[#123f35]"
            >
              {attribute.status === "active" ? "غیرفعال کردن" : "فعال کردن"}
            </button>

            <AttributeActions
              attribute={attribute}
              onToggle={() => onToggle(attribute)}
              onDelete={() => onDelete(attribute)}
            />
          </div>
        </div>
      ))}

      {attributes.length === 0 && <AttributeEmptyState />}
    </div>
  );
}
