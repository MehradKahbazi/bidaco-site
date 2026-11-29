import type { MockAttributeType } from "../../types/attribute.mock.types";
import type {
  AttributeStatusFilter,
  AttributeTypeFilter,
} from "./attributes-table.types";

/**
 * Human-readable labels for supported attribute types.
 */
export const ATTRIBUTE_TYPE_LABELS: Record<MockAttributeType, string> = {
  text: "متنی",
  number: "عددی",
  boolean: "بله / خیر",
  color: "رنگ",
  select: "انتخابی",
  multiselect: "چندانتخابی",
};

/**
 * Options displayed in the attribute type filter.
 */
export const ATTRIBUTE_TYPE_FILTER_OPTIONS: {
  value: AttributeTypeFilter;
  label: string;
}[] = [
  { value: "all", label: "همه نوع‌ها" },
  { value: "text", label: "متنی" },
  { value: "number", label: "عددی" },
  { value: "boolean", label: "بله / خیر" },
  { value: "color", label: "رنگ" },
  { value: "select", label: "انتخابی" },
  { value: "multiselect", label: "چندانتخابی" },
];

/**
 * Options displayed in the attribute status filter.
 */
export const ATTRIBUTE_STATUS_FILTER_OPTIONS: {
  value: AttributeStatusFilter;
  label: string;
}[] = [
  { value: "all", label: "همه وضعیت‌ها" },
  { value: "active", label: "فعال" },
  { value: "inactive", label: "غیرفعال" },
];
