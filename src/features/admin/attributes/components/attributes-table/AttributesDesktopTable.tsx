import type { MockAdminAttribute } from "../../types/attribute.mock.types";

import { ATTRIBUTE_TYPE_LABELS } from "./attributes-table.constants";
import AttributeActions from "./AttributeActions";
import AttributeEmptyState from "./AttributeEmptyState";
import { BooleanLabel, StatusBadge } from "./AttributeStatus";

/**
 * Props accepted by the desktop attributes table.
 */
type AttributesDesktopTableProps = {
  /** Attributes matching the current filters. */
  attributes: MockAdminAttribute[];
  /** Total number of attributes before filtering. */
  total: number;
  /** Whether the current user can update attributes. */
  canUpdate: boolean;
  /** Whether the current user can delete attributes. */
  canDelete: boolean;
  /** Toggles an attribute status. */
  onToggle: (attribute: MockAdminAttribute) => void | Promise<void>;
  /** Requests deletion of an attribute. */
  onDelete: (attribute: MockAdminAttribute) => void;
};

/**
 * Renders the desktop table layout and its result count.
 *
 * @param props - Filtered attributes, permissions, and action handlers.
 * @returns The desktop attributes table.
 */
export default function AttributesDesktopTable({
  attributes,
  total,
  canUpdate,
  canDelete,
  onToggle,
  onDelete,
}: AttributesDesktopTableProps) {
  return (
    <div className="hidden overflow-hidden rounded-2xl border border-[#eae9e3] bg-white md:block">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-right">
          <thead className="bg-[#fafbf8] text-xs text-gray-500">
            <tr>
              <th className="px-5 py-4 font-medium">ویژگی</th>
              <th className="px-5 py-4 font-medium">نوع ورودی</th>
              <th className="px-5 py-4 font-medium">مقادیر</th>
              <th className="px-5 py-4 font-medium">قابل فیلتر</th>
              <th className="px-5 py-4 font-medium">وضعیت</th>
              <th className="px-5 py-4 font-medium">عملیات</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#f0f0eb]">
            {attributes.map((attribute) => (
              <tr key={attribute.id} className="transition hover:bg-[#fcfcfa]">
                <td className="px-5 py-4">
                  <p className="text-sm font-medium text-gray-800">
                    {attribute.name}
                  </p>
                  <p className="mt-1 text-xs text-gray-400">
                    {attribute.id} · {attribute.slug}
                  </p>
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {ATTRIBUTE_TYPE_LABELS[attribute.type]}
                </td>

                <td className="px-5 py-4 text-sm text-gray-600">
                  {attribute.values.length
                    ? `${attribute.values.length.toLocaleString("fa-IR")} مقدار`
                    : "—"}
                </td>

                <td className="px-5 py-4">
                  <BooleanLabel value={attribute.isFilterable} />
                </td>

                <td className="px-5 py-4">
                  <StatusBadge status={attribute.status} />
                </td>

                <td className="px-5 py-4">
                  <AttributeActions
                    attribute={attribute}
                    canUpdate={canUpdate}
                    canDelete={canDelete}
                    onToggle={() => onToggle(attribute)}
                    onDelete={() => onDelete(attribute)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {attributes.length === 0 && <AttributeEmptyState />}

      <div className="border-t border-[#f0f0eb] px-5 py-4 text-xs text-gray-400">
        نمایش {attributes.length.toLocaleString("fa-IR")} از{" "}
        {total.toLocaleString("fa-IR")} ویژگی
      </div>
    </div>
  );
}
